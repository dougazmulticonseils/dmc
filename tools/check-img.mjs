import { chromium } from "playwright-core";
import fs from "node:fs";
const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
const src = await p.evaluate(() => {
  const i = [...document.querySelectorAll("img")].find(x => x.src.includes("hero-montagnes") || x.currentSrc.includes("hero-montagnes"));
  return i ? { url: i.currentSrc, nw: i.naturalWidth, nh: i.naturalHeight } : null;
});
console.log(JSON.stringify(src));
if (src) {
  const r = await p.request.get(src.url);
  fs.writeFileSync("c:/Users/zenbook/Desktop/Dougaz/tools/shots/servi.png", await r.body());
}
await b.close();
