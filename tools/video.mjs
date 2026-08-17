/**
 * Enregistrement d'une vidéo de présentation du site.
 * Usage : node video.mjs [desktop|mobile]
 *
 * Le défilement est piloté par le TEMPS, pas par l'image. La version précédente
 * avançait d'un nombre fixe de pixels à chaque rendu : sur une machine rapide,
 * ça donnait plusieurs milliers de pixels par seconde et rien n'était lisible.
 * Ici la vitesse est en pixels par seconde, et elle s'adapte à la hauteur de
 * chaque page pour que toutes défilent en un temps comparable - une page longue
 * ne dure pas trois fois plus qu'une page courte.
 *
 * S'y ajoutent une accélération et un freinage progressifs : un défilement qui
 * démarre et s'arrête net se lit comme un saut, pas comme une lecture.
 *
 * Sortie en .webm dans tools/video/.
 */
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const MODE = process.argv[2] === "mobile" ? "mobile" : "desktop";
// Cible : `node <script>.mjs https://…` ou BASE_URL, sinon le poste local.
const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");
const SORTIE = path.resolve("video", MODE);

const VUE = MODE === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 900 };

/** Durée visée pour le défilement d'une page, hors pauses. */
const DUREE_DEFILEMENT = 11;
/** Garde-fous : jamais illisible, jamais interminable. */
const VITESSE_MIN = 220;
const VITESSE_MAX = 620;

const PAUSE_HAUT = 2600;
const PAUSE_BAS = 1600;

const PARCOURS = [
  { url: "/" },
  { url: "/normes", etagere: true },
  { url: "/normes/iso-22716" },
  { url: "/formations" },
  { url: "/formations/iso-9001-mise-en-oeuvre" },
  { url: "/services" },
  { url: "/a-propos" },
  { url: "/devis" },
];

fs.mkdirSync(SORTIE, { recursive: true });
for (const f of fs.readdirSync(SORTIE)) fs.rmSync(path.join(SORTIE, f));

const navigateur = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await navigateur.newContext({
  viewport: VUE,
  locale: "fr-FR",
  deviceScaleFactor: MODE === "mobile" ? 2 : 1,
  isMobile: MODE === "mobile",
  hasTouch: MODE === "mobile",
  recordVideo: { dir: SORTIE, size: VUE },
});

// Le bandeau de consentement masquerait une partie de la page en démonstration
await ctx.addInitScript(() => {
  try {
    localStorage.setItem("dmc-consentement", "refuse");
  } catch {}
});

const page = await ctx.newPage();
const debut = Date.now();

for (const etape of PARCOURS) {
  await page.goto(BASE + etape.url, { waitUntil: "networkidle", timeout: 60000 });

  // Les images en chargement différé n'apparaissent qu'une fois approchées :
  // on parcourt la page une première fois, hors caméra utile, puis on remonte.
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
  await page.waitForTimeout(PAUSE_HAUT);

  // L'étagère 3D ne se voit qu'en interaction : on sort deux livres.
  if (etape.etagere && MODE === "desktop") {
    const scene = page.locator("div[class*='scene']").first();
    if (await scene.count()) {
      await scene.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
      const livres = page.locator("ul[class*='rangee'] > li");
      for (const i of [2, 5]) {
        await livres.nth(i).hover();
        await page.waitForTimeout(2300);
      }
      await page.mouse.move(20, 20);
      await page.waitForTimeout(900);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(700);
    }
  }

  await page.evaluate(
    async ({ duree, vmin, vmax }) => {
      await new Promise((res) => {
        const total = () =>
          document.documentElement.scrollHeight - window.innerHeight;
        const distance = total();
        if (distance <= 0) return res();

        // Vitesse ajustée à la page, puis bornée.
        const vitesse = Math.min(vmax, Math.max(vmin, distance / duree));
        const RAMPE = 0.7; // secondes d'accélération et de freinage

        let y = 0;
        let t0 = null;
        let derniere = null;

        const avancer = (t) => {
          if (t0 === null) t0 = derniere = t;
          const dt = (t - derniere) / 1000;
          derniere = t;
          const ecoule = (t - t0) / 1000;

          // Facteur 0→1 au démarrage, 1→0 à l'approche du bas.
          const restant = distance - y;
          const montee = Math.min(1, ecoule / RAMPE);
          const descente = Math.min(1, restant / (vitesse * RAMPE));
          const facteur = Math.max(0.12, Math.min(montee, descente));

          y = Math.min(distance, y + vitesse * facteur * dt);
          window.scrollTo(0, y);

          if (y < distance - 1) requestAnimationFrame(avancer);
          else res();
        };
        requestAnimationFrame(avancer);
      });
    },
    { duree: DUREE_DEFILEMENT, vmin: VITESSE_MIN, vmax: VITESSE_MAX },
  );

  await page.waitForTimeout(PAUSE_BAS);
}

await page.waitForTimeout(800);
await ctx.close();
await navigateur.close();

const secondes = Math.round((Date.now() - debut) / 1000);
for (const f of fs.readdirSync(SORTIE).filter((f) => f.endsWith(".webm"))) {
  const cible = path.join(SORTIE, `dmc-${MODE}.webm`);
  if (path.join(SORTIE, f) !== cible) fs.renameSync(path.join(SORTIE, f), cible);
  const ko = Math.round(fs.statSync(cible).size / 1024);
  console.log(`${MODE} : ${cible}  (${ko} Ko, ~${secondes} s)`);
}
