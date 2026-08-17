import { chromium } from "playwright-core";
import fs from "node:fs";
const out = "c:/Users/zenbook/Desktop/Dougaz/tools/shots";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "msedge", headless: true });
const pages = [
  ["accueil", "http://localhost:3000/", 1440, 900],
  ["catalogue", "http://localhost:3000/formations", 1440, 900],
  ["fiche-selecteur", "http://localhost:3000/formations/auditeur-interne-par-norme", 1440, 900],
  ["cms", "http://localhost:3000/keystatic", 1440, 900],
  ["accueil-mobile", "http://localhost:3000/", 390, 844],
];
for (const [nom, url, w, h] of pages) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR" });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${out}/${nom}.png`, fullPage: nom !== "cms" });
  console.log(nom + " -> " + (await p.title()));
  await ctx.close();
}
await b.close();
