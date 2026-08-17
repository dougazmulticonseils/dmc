/**
 * Recette automatisée du site (backlog E20 / E21).
 * Usage : node recette.mjs   — le serveur doit tourner sur :3000
 *
 * Vérifie, page par page :
 *   — statut HTTP
 *   — unicité et longueur des <title> et <meta description>
 *   — présence d'un h1 unique et hiérarchie des titres
 *   — images sans attribut alt
 *   — liens internes cassés
 *   — champs de formulaire sans libellé associé
 *   — contraste insuffisant sur le texte
 *   — débordement horizontal en 375 px
 */
import { chromium } from "playwright-core";

// Cible : `node <script>.mjs https://…` ou BASE_URL, sinon le poste local.
const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");
const PAGES = [
  "/", "/a-propos", "/a-propos/sami-dougaz",
  "/services", "/services/conseil-accompagnement", "/services/audit",
  "/services/formation", "/services/veille-normative",
  "/normes", "/normes/iso-9001", "/normes/iso-22716", "/normes/iso-18295",
  "/normes/iso-37001", "/normes/rse",
  "/formations", "/formations/iso-9001-mise-en-oeuvre",
  "/formations/auditeur-interne-par-norme",
  "/references", "/actualites", "/contact", "/devis", "/rendez-vous",
  "/mentions-legales", "/confidentialite", "/page-qui-nexiste-pas",
];

/**
 * Contenu attendu sur les pages de liste.
 *
 * Cette vérification manquait, et elle a coûté cher : le catalogue en ligne
 * affichait « 0 formation » tout en répondant 200, avec un `h1` correct, aucun
 * lien cassé et zéro défaut de contraste. Tous les contrôles passaient sur une
 * page vide. Un audit qui ne regarde que la forme valide une coquille.
 */
const CONTENU_ATTENDU = [
  { url: "/formations", motif: /\/formations\/[a-z0-9-]{6,}/g, mini: 12, quoi: "fiches formation" },
  { url: "/normes", motif: /\/normes\/[a-z0-9-]{3,}/g, mini: 9, quoi: "fiches norme" },
  { url: "/services", motif: /\/services\/[a-z0-9-]{4,}/g, mini: 4, quoi: "fiches service" },
  { url: "/ressources", motif: /\/ressources\/[a-z0-9-]{6,}/g, mini: 1, quoi: "ressources" },
];

const luminance = (r, g, b) => {
  const f = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

const b = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "fr-FR" });
const page = await ctx.newPage();

const titres = new Map();
const descriptions = new Map();
const problemes = [];
const liensInternes = new Set();
/** Textes posés sur photo ou dégradé : le contraste ne s'y calcule pas au DOM. */
let horsPortee = 0;
const detailHorsPortee = [];

for (const url of PAGES) {
  const rep = await page.goto(BASE + url, { waitUntil: "networkidle", timeout: 60000 });
  const statut = rep?.status() ?? 0;
  const attendu = url === "/page-qui-nexiste-pas" ? 404 : 200;
  if (statut !== attendu) problemes.push(`${url} — statut ${statut} (attendu ${attendu})`);
  if (statut >= 500) continue;

  const audit = await page.evaluate(() => {
    const lum = (r, g, b) => {
      const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const rgb = (s) => (s.match(/\d+/g) || []).slice(0, 3).map(Number);

    const h1 = [...document.querySelectorAll("h1")];
    const niveaux = [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => +h.tagName[1]);
    let sauts = [];
    for (let i = 1; i < niveaux.length; i++)
      if (niveaux[i] - niveaux[i - 1] > 1) sauts.push(`h${niveaux[i - 1]}→h${niveaux[i]}`);

    const imgsSansAlt = [...document.querySelectorAll("img")]
      .filter((i) => i.getAttribute("alt") === null)
      .map((i) => i.currentSrc || i.src);

    const champsSansLabel = [...document.querySelectorAll("input,select,textarea")]
      .filter((f) => {
        if (["hidden", "submit", "button"].includes(f.type)) return false;
        if (f.getAttribute("aria-label") || f.getAttribute("aria-labelledby")) return false;
        if (f.id && document.querySelector(`label[for="${CSS.escape(f.id)}"]`)) return false;
        return !f.closest("label");
      })
      .map((f) => f.name || f.id || f.type);

    // Contraste du texte visible
    //
    // Un fond photographique ou en dégradé n'apparaît pas dans `backgroundColor`.
    // La remontée d'ancêtres tombe alors sur le blanc de la page et conclut à
    // 1,00:1 sur du texte blanc parfaitement lisible. Ces cas sont comptés à part
    // plutôt que signalés à tort : à sept faux positifs, un vrai défaut de
    // contraste passerait inaperçu dans la liste.
    const faibles = [];
    let nonMesures = 0;
    const exemplesNonMesures = [];

    // Renvoie la couleur de fond effective, ou null si elle n'est pas calculable.
    // La remontée s'arrête au premier ancêtre réellement peint : sans cette
    // borne, il suffisait d'un seul calque n'importe où dans la page pour
    // déclarer tout le texte inanalysable - et l'audit rendait un « aucun
    // problème » qui ne prouvait rien.
    const fondEffectif = (el) => {
      const r = el.getBoundingClientRect();
      for (let a = el; a && a !== document.documentElement; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (s.backgroundImage !== "none") return null;

        for (const m of a.querySelectorAll(":scope > *")) {
          if (m === el || m.contains(el)) continue;
          const ms = getComputedStyle(m);
          if (ms.position !== "absolute" && ms.position !== "fixed") continue;
          const visuel =
            m instanceof HTMLImageElement ||
            m instanceof HTMLVideoElement ||
            m instanceof SVGElement ||
            ms.backgroundImage !== "none";
          if (!visuel) continue;
          // Seul un calque qui recouvre entièrement le texte le rend illisible
          // au calcul ; un décor posé ailleurs dans la page ne compte pas.
          const mr = m.getBoundingClientRect();
          if (mr.left <= r.left && mr.right >= r.right && mr.top <= r.top && mr.bottom >= r.bottom)
            return null;
        }

        if (s.backgroundColor !== "rgba(0, 0, 0, 0)") return s.backgroundColor;
      }
      return null;
    };

    for (const el of document.querySelectorAll("p,li,a,span,h1,h2,h3,dt,dd,button,label")) {
      const t = el.textContent?.trim();
      if (!t || t.length < 3 || el.children.length > 0) continue;
      const st = getComputedStyle(el);
      if (st.visibility === "hidden" || st.display === "none" || +st.opacity === 0) continue;
      const bg = fondEffectif(el);
      if (!bg) {
        nonMesures++;
        if (exemplesNonMesures.length < 4) exemplesNonMesures.push(t.slice(0, 34));
        continue;
      }
      const [fr, fg, fb] = rgb(st.color);
      const [br, bg2, bb] = rgb(bg);
      if ([fr, fg, fb, br, bg2, bb].some((v) => v === undefined)) continue;
      const L1 = lum(fr, fg, fb), L2 = lum(br, bg2, bb);
      const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const taille = parseFloat(st.fontSize);
      const gras = +st.fontWeight >= 700;
      const seuil = taille >= 24 || (taille >= 18.66 && gras) ? 3 : 4.5;
      if (ratio < seuil)
        faibles.push(`${ratio.toFixed(2)}:1 (seuil ${seuil}) « ${t.slice(0, 45)} »`);
    }

    return {
      titre: document.title,
      description: document.querySelector('meta[name="description"]')?.content ?? "",
      nbH1: h1.length,
      sauts: [...new Set(sauts)],
      imgsSansAlt,
      champsSansLabel,
      faibles: [...new Set(faibles)].slice(0, 5),
      nonMesures,
      exemplesNonMesures,
      liens: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
      debordement: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });

  audit.liens.forEach((l) => liensInternes.add(l.split("#")[0].split("?")[0]));

  if (url !== "/page-qui-nexiste-pas") {
    if (titres.has(audit.titre)) problemes.push(`${url} — <title> identique à ${titres.get(audit.titre)}`);
    titres.set(audit.titre, url);
    if (audit.titre.length > 65) problemes.push(`${url} — <title> ${audit.titre.length} car. (>65)`);
    if (!audit.description) problemes.push(`${url} — meta description absente`);
    else {
      if (descriptions.has(audit.description))
        problemes.push(`${url} — description identique à ${descriptions.get(audit.description)}`);
      descriptions.set(audit.description, url);
      if (audit.description.length > 160)
        problemes.push(`${url} — description ${audit.description.length} car. (>160)`);
    }
  }
  if (audit.nbH1 !== 1) problemes.push(`${url} — ${audit.nbH1} balise(s) h1`);
  if (audit.sauts.length) problemes.push(`${url} — saut de niveau de titre : ${audit.sauts.join(", ")}`);
  if (audit.imgsSansAlt.length) problemes.push(`${url} — ${audit.imgsSansAlt.length} image(s) sans alt`);
  if (audit.champsSansLabel.length)
    problemes.push(`${url} — champ(s) sans libellé : ${audit.champsSansLabel.join(", ")}`);
  audit.faibles.forEach((f) => problemes.push(`${url} — contraste ${f}`));
  horsPortee += audit.nonMesures;
  if (audit.nonMesures > 0)
    detailHorsPortee.push(
      `${url} — ${audit.nonMesures} : ${audit.exemplesNonMesures.join(" · ")}`,
    );

  // Mobile 375 px
  await page.setViewportSize({ width: 375, height: 800 });
  await page.waitForTimeout(400);
  const deborde = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  if (deborde) problemes.push(`${url} — débordement horizontal en 375 px`);
  await page.setViewportSize({ width: 1440, height: 900 });
}

// Les pages de liste contiennent-elles vraiment quelque chose ?
for (const { url, motif, mini, quoi } of CONTENU_ATTENDU) {
  const r = await page.request.get(BASE + url);
  const html = await r.text();
  const n = new Set(html.match(motif) ?? []).size;
  if (n < mini) problemes.push(`${url} — ${n} ${quoi} listées, ${mini} attendues au minimum`);
}

// Liens internes cassés
const aTester = [...liensInternes].filter((l) => !PAGES.includes(l));
for (const l of aTester) {
  const r = await page.request.get(BASE + l);
  if (r.status() >= 400) problemes.push(`lien cassé : ${l} (${r.status()})`);
}

await b.close();

console.log(`\n${PAGES.length} pages auditées, ${aTester.length} liens supplémentaires vérifiés.`);
if (horsPortee > 0) {
  console.log(
    `\n${horsPortee} texte(s) posés sur photo ou dégradé : contraste à vérifier à l'œil,` +
      ` il ne se calcule pas au DOM.`,
  );
  detailHorsPortee.forEach((d) => console.log("  ~ " + d));
}
if (problemes.length === 0) console.log("Aucun problème détecté.");
else {
  console.log(`\n${problemes.length} point(s) à corriger :\n`);
  problemes.forEach((p) => console.log("  • " + p));
}
