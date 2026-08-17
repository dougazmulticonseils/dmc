/**
 * Analyse du poids transféré, par page et par type de ressource.
 * Usage : node poids.mjs [https://…]
 *
 * Complément volontaire à perf.mjs. Le LCP mesuré depuis un poste de travail
 * varie du simple au triple selon la charge de la machine ; le nombre d'octets
 * transférés, lui, ne bouge pas. C'est donc là-dessus qu'on peut raisonner et
 * décider - et c'est ce qui gouverne le temps de chargement sur un réseau lent.
 */
import { chromium } from "playwright-core";

const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");

const PAGES = ["/", "/normes", "/formations", "/services", "/a-propos", "/devis"];

const ko = (o) => Math.round(o / 1024);
const b = await chromium.launch({ channel: "msedge", headless: true });

const total = {};
const lourds = [];

console.log(`\ncible : ${BASE}\n`);
console.log(
  "page              total   html    js   css  images  polices  requêtes",
);
console.log("-".repeat(74));

for (const url of PAGES) {
  // Contexte neuf : aucun cache, on mesure ce que voit un primo-visiteur.
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => {
    try { localStorage.setItem("dmc-consentement", "refuse"); } catch {}
  });
  const page = await ctx.newPage();

  const parType = { html: 0, js: 0, css: 0, image: 0, font: 0, autre: 0 };
  let requetes = 0;

  page.on("response", async (r) => {
    requetes++;
    const t = r.request().resourceType();
    const cl = Number(r.headers()["content-length"] ?? 0);
    let taille = cl;
    if (!taille) {
      try { taille = (await r.body()).length; } catch { taille = 0; }
    }
    const cle =
      t === "document" ? "html"
      : t === "script" ? "js"
      : t === "stylesheet" ? "css"
      : t === "image" ? "image"
      : t === "font" ? "font"
      : "autre";
    parType[cle] += taille;
    if (taille > 60 * 1024) {
      lourds.push({ url, ressource: r.url().split("/").pop().slice(0, 52), ko: ko(taille), type: cle });
    }
  });

  await page.goto(BASE + url, { waitUntil: "networkidle", timeout: 90000 });
  // Le défilement déclenche le chargement différé des images.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
  });
  await page.waitForTimeout(2500);

  const somme = Object.values(parType).reduce((a, b) => a + b, 0);
  total[url] = somme;
  console.log(
    url.padEnd(16) +
      String(ko(somme)).padStart(6) +
      String(ko(parType.html)).padStart(7) +
      String(ko(parType.js)).padStart(6) +
      String(ko(parType.css)).padStart(6) +
      String(ko(parType.image)).padStart(8) +
      String(ko(parType.font)).padStart(9) +
      String(requetes).padStart(10),
  );

  await ctx.close();
}

console.log("\nRessources de plus de 60 Ko :\n");
const vues = new Set();
lourds
  .sort((a, b) => b.ko - a.ko)
  .forEach((r) => {
    if (vues.has(r.ressource)) return;
    vues.add(r.ressource);
    console.log(`  ${String(r.ko).padStart(4)} Ko  ${r.type.padEnd(6)} ${r.ressource}  (${r.url})`);
  });

await b.close();
