import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "msedge", headless: true });
const sites = [
  ["McKinsey", "https://www.mckinsey.com/"],
  ["BCG", "https://www.bcg.com/"],
  ["Bain", "https://www.bain.com/"],
  ["Mistral (ref design)", "https://mistral.ai/"],
  ["AFNOR", "https://competences.afnor.org/"],
];
for (const [nom, url] of sites) {
  const ctx = await b.newContext({ locale: "fr-FR" });
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await p.waitForTimeout(2500);
    const info = await p.evaluate(() => {
      const g = (el) => el ? getComputedStyle(el) : null;
      const h = document.querySelector("h1, h2");
      const bd = document.body;
      const poids = new Set();
      document.querySelectorAll("h1,h2,h3,p,a,span,li").forEach(e => {
        const w = getComputedStyle(e).fontWeight;
        if (w) poids.add(w);
      });
      const faces = [];
      try {
        document.fonts.forEach(f => faces.push(f.family + " " + f.weight));
      } catch {}
      return {
        titre: h ? g(h).fontFamily : "-",
        titrePoids: h ? g(h).fontWeight : "-",
        corps: g(bd).fontFamily,
        corpsTaille: g(bd).fontSize,
        poids: [...poids].sort((a,b)=>a-b).join(", "),
        faces: [...new Set(faces)].slice(0, 10).join(" | "),
      };
    });
    console.log("=== " + nom);
    console.log("  titre  : " + info.titre + "  (poids " + info.titrePoids + ")");
    console.log("  corps  : " + info.corps + "  " + info.corpsTaille);
    console.log("  poids utilises : " + info.poids);
    console.log("  @font-face : " + info.faces);
  } catch (e) { console.log("=== " + nom + " : ECHEC " + e.message.split("\n")[0]); }
  await ctx.close();
}
await b.close();
