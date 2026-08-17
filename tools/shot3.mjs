import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "msedge", headless: true });
const out = "c:/Users/zenbook/Desktop/Dougaz/tools/shots";
for (const [n, u, w, h, full] of [
  ["hero", "http://localhost:3000/", 1440, 900, false],
  ["accueil-v2", "http://localhost:3000/", 1440, 900, true],
  ["expert", "http://localhost:3000/", 1440, 900, false],
  ["hero-mobile", "http://localhost:3000/", 390, 844, false],
]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, locale: "fr-FR" });
  const p = await ctx.newPage();
  await p.goto(u, { waitUntil: "networkidle", timeout: 60000 });
  // Derouler la page pour declencher le lazy-loading des images sous la ligne de flottaison
  await p.evaluate(async () => {
    await new Promise((res) => { let y = 0; const t = setInterval(() => {
      window.scrollBy(0, 500); y += 500;
      if (y >= document.body.scrollHeight + 800) { clearInterval(t); res(); } }, 60); });
  });
  await p.waitForTimeout(1200);
  if (n === "expert") { await p.locator("text=Sami Dougaz").first().scrollIntoViewIfNeeded(); await p.waitForTimeout(600); }
  else await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(500);
  await p.screenshot({ path: out + "/" + n + ".png", fullPage: full });
  await ctx.close();
}
await b.close();
console.log("captures ok");
