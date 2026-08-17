/**
 * Audit de l'arbre d'accessibilité.
 *
 * Portée et limites, à dire franchement : ce script n'est pas un lecteur
 * d'écran. Il inspecte l'arbre que Chromium expose à NVDA, JAWS ou VoiceOver -
 * rôles, noms accessibles, niveaux de titre, points de repère, ordre de
 * tabulation. C'est ce que le lecteur d'écran énonce, et l'immense majorité des
 * défauts s'y voient. Ce qu'il ne remplace pas : la qualité de la voix de
 * synthèse, la verbosité réelle, et le jugement d'un utilisateur habitué.
 *
 * Usage : node lecteur-ecran.mjs
 */
import { chromium } from "playwright-core";

// Cible : `node <script>.mjs https://…` ou BASE_URL, sinon le poste local.
const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");
const PAGES = [
  "/", "/normes", "/normes/iso-9001", "/formations", "/services",
  "/a-propos", "/contact", "/devis", "/ressources",
];

const problemes = [];
const ajouter = (url, msg) => problemes.push(`${url} — ${msg}`);

const b = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "fr-FR" });
await ctx.addInitScript(() => {
  try { localStorage.setItem("dmc-consentement", "refuse"); } catch {}
});
const page = await ctx.newPage();

for (const url of PAGES) {
  await page.goto(BASE + url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(300);

  // ---------------------------------------------------------------- 1. Repères
  const reperes = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    banner: document.querySelectorAll("header, [role=banner]").length,
    main: document.querySelectorAll("main, [role=main]").length,
    contentinfo: document.querySelectorAll("footer, [role=contentinfo]").length,
    nav: document.querySelectorAll("nav, [role=navigation]").length,
  }));

  if (!reperes.lang) ajouter(url, "attribut lang absent sur <html>");
  else if (!reperes.lang.startsWith("fr"))
    ajouter(url, `lang="${reperes.lang}" au lieu de fr`);
  if (reperes.main !== 1) ajouter(url, `${reperes.main} élément <main> (attendu 1)`);
  if (reperes.banner === 0) ajouter(url, "aucun repère d'en-tête");
  if (reperes.contentinfo === 0) ajouter(url, "aucun repère de pied de page");

  // ------------------------------------------------- 2. Noms accessibles
  // Un lien ou un bouton sans nom est annoncé « lien » tout court : l'utilisateur
  // ne sait pas où il mène.
  const anonymes = await page.evaluate(() => {
    const nom = (el) => {
      const aria = el.getAttribute("aria-label");
      if (aria?.trim()) return aria.trim();
      const par = el.getAttribute("aria-labelledby");
      if (par) {
        const t = par.split(/\s+/).map((i) => document.getElementById(i)?.textContent ?? "").join(" ");
        if (t.trim()) return t.trim();
      }
      const img = el.querySelector("img[alt]");
      const txt = (el.textContent ?? "").trim() || (img?.getAttribute("alt") ?? "").trim();
      return txt;
    };
    const out = [];
    for (const el of document.querySelectorAll("a[href], button")) {
      const s = getComputedStyle(el);
      if (s.display === "none" || s.visibility === "hidden") continue;
      if (el.closest("[aria-hidden=true]")) continue;
      if (!nom(el)) out.push(`${el.tagName.toLowerCase()} → ${el.getAttribute("href") ?? "(bouton)"}`);
    }
    return out;
  });
  anonymes.forEach((a) => ajouter(url, `sans nom accessible : ${a}`));

  // Un nom accessible qui répète l'information est aussi pénible qu'un nom
  // absent : l'utilisateur écoute trois fois la même chose avant de savoir où
  // il va. C'est le défaut qu'avait l'étagère 3D, dont les faces reprenaient
  // toutes le même texte.
  const redondants = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("a[href], button")) {
      if (getComputedStyle(el).display === "none") continue;
      if (el.closest("[aria-hidden=true]")) continue;
      const nom = (el.getAttribute("aria-label") || el.textContent || "")
        .replace(/\s+/g, " ")
        .trim();
      if (nom.length < 12) continue;
      const mots = nom.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) ?? [];
      if (mots.length < 4) continue;
      const uniques = new Set(mots);
      if (uniques.size <= mots.length / 2) out.push(nom.slice(0, 60));
    }
    return [...new Set(out)];
  });
  redondants.forEach((r) => ajouter(url, `nom accessible redondant : « ${r} »`));

  // ------------------------------------------- 3. Champs de formulaire nommés
  const champsMuets = await page.evaluate(() =>
    [...document.querySelectorAll("input:not([type=hidden]), select, textarea")]
      .filter((f) => {
        if (f.getAttribute("aria-label")?.trim()) return false;
        if (f.id && document.querySelector(`label[for="${CSS.escape(f.id)}"]`)) return false;
        if (f.closest("label")) return false;
        return true;
      })
      .map((f) => f.name || f.id || f.type),
  );
  champsMuets.forEach((c) => ajouter(url, `champ sans libellé annoncé : ${c}`));

  // -------------------------------------- 4. Hiérarchie des titres réellement lue
  const titres = await page.evaluate(() =>
    [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
      .filter((h) => getComputedStyle(h).display !== "none" && !h.closest("[aria-hidden=true]"))
      .map((h) => ({ n: +h.tagName[1], t: (h.textContent ?? "").trim().slice(0, 40) })),
  );
  if (titres.length && titres[0].n !== 1)
    ajouter(url, `le premier titre est un h${titres[0].n}, pas un h1`);
  for (let i = 1; i < titres.length; i++) {
    if (titres[i].n - titres[i - 1].n > 1)
      ajouter(url, `saut h${titres[i - 1].n} → h${titres[i].n} avant « ${titres[i].t} »`);
  }

  // ------------------------------------- 5. Pièges au clavier et ordre de tabulation
  const pieges = await page.evaluate(() => {
    const out = [];
    // Un élément focusable caché derrière aria-hidden est atteint au clavier
    // mais jamais annoncé : l'utilisateur perd le focus dans le vide.
    for (const el of document.querySelectorAll("[aria-hidden=true]")) {
      const f = el.querySelectorAll("a[href], button, input, select, textarea, [tabindex]");
      for (const x of f) {
        if (x.getAttribute("tabindex") === "-1") continue;
        if (getComputedStyle(x).display === "none") continue;
        // `inert` retire déjà tout le sous-arbre de la tabulation ET de l'arbre
        // d'accessibilité. Sans cette exception, un carrousel correctement
        // construit - diapositives masquées mais présentes - était signalé à
        // tort, huit fois par page.
        if (x.closest("[inert]")) continue;
        out.push(`focusable dans un aria-hidden : ${x.tagName.toLowerCase()}`);
      }
    }
    // tabindex positif : impose un ordre artificiel, à proscrire
    for (const el of document.querySelectorAll("[tabindex]")) {
      if (+el.getAttribute("tabindex") > 0)
        out.push(`tabindex=${el.getAttribute("tabindex")} sur ${el.tagName.toLowerCase()}`);
    }
    return out;
  });
  pieges.forEach((p) => ajouter(url, p));

  // ------------------------------------------ 6. Images décoratives vs porteuses
  const images = await page.evaluate(() => {
    const out = [];
    for (const img of document.querySelectorAll("img")) {
      if (!img.hasAttribute("alt")) out.push(`img sans attribut alt : ${img.src.slice(-40)}`);
    }
    return out;
  });
  images.forEach((i) => ajouter(url, i));
}

// ------------------------------------- 7. Parcours au clavier de la page d'accueil
await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
const parcours = [];
for (let i = 0; i < 22; i++) {
  await page.keyboard.press("Tab");
  const info = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const s = getComputedStyle(el);
    // Le nom accessible ignore les descendants masqués : un « → » décoratif
    // porté par un aria-hidden n'est pas énoncé, il ne doit pas figurer ici.
    const nomAccessible = (n) => {
      if (n.nodeType === Node.TEXT_NODE) return n.textContent ?? "";
      if (n.nodeType !== Node.ELEMENT_NODE) return "";
      if (n.getAttribute("aria-hidden") === "true") return "";
      if (getComputedStyle(n).display === "none") return "";
      return [...n.childNodes].map(nomAccessible).join("");
    };
    return {
      balise: el.tagName.toLowerCase(),
      nom: (el.getAttribute("aria-label") || nomAccessible(el))
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 38),
      visible: el.getBoundingClientRect().width > 0 && s.visibility !== "hidden",
      anneau: s.outlineStyle !== "none" || s.boxShadow !== "none",
    };
  });
  if (!info) break;
  parcours.push(info);
  if (!info.visible) ajouter("/", `focus sur un élément invisible : ${info.balise} « ${info.nom} »`);
  if (!info.nom) ajouter("/", `focus sur un élément muet : ${info.balise}`);
}

// --------------------------------- 8. L'étagère 3D telle qu'elle est annoncée
await page.goto(BASE + "/normes", { waitUntil: "networkidle", timeout: 60000 });
const etagere = await page
  .locator("ul[class*='rangee']")
  .first()
  .ariaSnapshot()
  .catch(() => "");
const livresAnnonces = (etagere.match(/- link "/g) ?? []).length;
if (livresAnnonces !== 9)
  ajouter("/normes", `étagère : ${livresAnnonces} liens annoncés au lieu de 9`);

await b.close();

// ------------------------------------------------------------------ Rapport
console.log("\nParcours au clavier depuis le haut de l'accueil :");
parcours.forEach((p, i) =>
  console.log(
    `  ${String(i + 1).padStart(2)}. ${p.balise.padEnd(7)} ${p.anneau ? "◉" : "○"}  ${p.nom || "(sans nom)"}`,
  ),
);

console.log(`\nPremiers livres annoncés par l'étagère :`);
console.log(
  etagere
    .split("\n")
    .filter((l) => l.includes("- link"))
    .slice(0, 3)
    .map((l) => "  " + l.trim())
    .join("\n") || "  (aucun)",
);

console.log("\n" + "-".repeat(64));
if (problemes.length === 0) console.log("Arbre d'accessibilité : aucun défaut relevé.");
else {
  console.log(`${problemes.length} point(s) :\n`);
  [...new Set(problemes)].forEach((p) => console.log("  • " + p));
}
