/**
 * Contrôle multi-navigateurs.
 *
 * La recette principale ne tourne que sur Chromium : elle vérifie la structure
 * du document, qui ne dépend pas du moteur. Ce script vérifie ce qui en dépend -
 * les propriétés récentes sur lesquelles le site s'appuie réellement, et dont
 * l'absence casserait silencieusement une page :
 *
 *   — `transform-style: preserve-3d` et `backface-visibility` : l'étagère 3D
 *   — `writing-mode: vertical-rl`                            : les dos de livres
 *   — `clip-path`                                            : la flèche de la frise
 *   — `aspect-ratio`, `object-fit`                           : les cartes à image
 *   — `:has()`                                               : utilisé par Tailwind
 *   — `svh`                                                  : la hauteur du hero
 *
 * Usage : node navigateurs.mjs
 */
import { chromium, firefox, webkit } from "playwright-core";

// Cible : `node <script>.mjs https://…` ou BASE_URL, sinon le poste local.
const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");
const PAGES = ["/", "/normes", "/services", "/a-propos", "/formations"];

const MOTEURS = [
  { nom: "Chromium (Edge)", lancer: () => chromium.launch({ channel: "msedge", headless: true }) },
  { nom: "Firefox", lancer: () => firefox.launch({ headless: true }) },
  { nom: "WebKit (Safari)", lancer: () => webkit.launch({ headless: true }) },
];

const SUPPORTS = [
  ["preserve-3d", "(transform-style: preserve-3d)"],
  ["backface-visibility", "(backface-visibility: hidden)"],
  ["writing-mode vertical", "(writing-mode: vertical-rl)"],
  ["clip-path", "(clip-path: polygon(0 0, 1px 0, 0 1px))"],
  ["aspect-ratio", "(aspect-ratio: 16/10)"],
  ["object-fit cover", "(object-fit: cover)"],
  [":has()", "selector(:has(*))"],
  ["unité svh", "(height: 10svh)"],
  // Réserve la hauteur du titre du hero : sans elle, le décalage de mise en
  // page revient à l'arrivée de la police.
  ["unité lh", "(min-height: 4lh)"],
];

const problemes = [];

for (const moteur of MOTEURS) {
  let nav;
  try {
    nav = await moteur.lancer();
  } catch (e) {
    console.log(`\n${moteur.nom} : indisponible (${e.message.split("\n")[0]})`);
    continue;
  }

  const ctx = await nav.newContext({ viewport: { width: 1440, height: 900 }, locale: "fr-FR" });
  await ctx.addInitScript(() => {
    try { localStorage.setItem("dmc-consentement", "refuse"); } catch {}
  });
  const page = await ctx.newPage();

  console.log(`\n=== ${moteur.nom} ===`);

  // 1. Propriétés CSS dont dépend la mise en page
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  const supports = await page.evaluate(
    (liste) => liste.map(([nom, q]) => [nom, CSS.supports(q)]),
    SUPPORTS,
  );
  for (const [nom, ok] of supports) {
    if (!ok) problemes.push(`${moteur.nom} — ${nom} non supporté`);
  }
  const absents = supports.filter(([, ok]) => !ok).map(([n]) => n);
  // Compte calculé et non écrit en dur : la liste s'allonge, le rapport doit
  // suivre. Il annonçait « 8/8 » alors que neuf propriétés étaient vérifiées.
  console.log(
    `  CSS : ${
      absents.length
        ? "MANQUE " + absents.join(", ")
        : `${SUPPORTS.length}/${SUPPORTS.length} supportées`
    }`,
  );

  // 2. Chaque page se charge, a un h1, et ne déborde pas en 375 px
  for (const url of PAGES) {
    const r = await page.goto(BASE + url, { waitUntil: "networkidle", timeout: 60000 });
    const statut = r.status();
    const nbH1 = await page.locator("h1").count();

    await page.setViewportSize({ width: 375, height: 800 });
    await page.waitForTimeout(350);
    const deborde = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    await page.setViewportSize({ width: 1440, height: 900 });

    // 304 : Firefox revalide son cache entre deux visites de la même page dans
    // le parcours. C'est une réponse normale, pas un échec de chargement.
    if (statut !== 200 && statut !== 304)
      problemes.push(`${moteur.nom} — ${url} statut ${statut}`);
    if (nbH1 !== 1) problemes.push(`${moteur.nom} — ${url} ${nbH1} h1`);
    if (deborde) problemes.push(`${moteur.nom} — ${url} déborde en 375 px`);

    console.log(
      `  ${url.padEnd(13)} ${statut}  h1:${nbH1}  ${deborde ? "DÉBORDE" : "largeur ok"}`,
    );
  }

  // 3. L'étagère 3D : le livre doit réellement pivoter au survol
  await page.goto(BASE + "/normes", { waitUntil: "networkidle", timeout: 60000 });
  const livre = page.locator("ul[class*='rangee'] > li").nth(3);
  await livre.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await livre.hover();
  await page.waitForTimeout(1400);
  const sorti = await page
    .locator("ul[class*='rangee'] > li[data-actif='true']")
    .count();
  const pivote = await livre.locator("a > span").first().evaluate((e) => {
    const m = new DOMMatrix(getComputedStyle(e).transform);
    return Math.round(Math.asin(Math.max(-1, Math.min(1, -m.m31))) * (180 / Math.PI));
  });
  if (sorti !== 1) problemes.push(`${moteur.nom} — étagère : le livre ne sort pas au survol`);
  if (Math.abs(pivote) < 80)
    problemes.push(`${moteur.nom} — étagère : rotation ${pivote}° au lieu de 90°`);
  console.log(`  étagère 3D : sorti=${sorti === 1 ? "oui" : "NON"}  rotation=${pivote}°`);

  await nav.close();
}

console.log("\n" + "-".repeat(60));
if (problemes.length === 0) console.log("Aucun écart entre moteurs.");
else {
  console.log(`${problemes.length} écart(s) :\n`);
  problemes.forEach((p) => console.log("  • " + p));
}
