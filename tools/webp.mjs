import { chromium } from "playwright-core";
import fs from "node:fs";
const dir = "C:/Users/zenbook/Desktop/Dougaz/Logo clients";
const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await (await b.newContext({ viewport: { width: 900, height: 400 } })).newPage();
for (const f of ["aazbqqulu.webp", "Poulina-PGH-Logo-1.webp"]) {
  const data = fs.readFileSync(dir + "/" + f).toString("base64");
  await p.setContent(`<body style="margin:0;background:#fff;display:flex;align-items:center;justify-content:center;height:400px">
    <img src="data:image/webp;base64,${data}" style="max-width:800px;max-height:360px">
  </body>`);
  await p.waitForTimeout(500);
  const dim = await p.evaluate(() => { const i = document.querySelector("img"); return i.naturalWidth + "x" + i.naturalHeight; });
  console.log(f + "  ->  " + dim);
  await p.screenshot({ path: "c:/Users/zenbook/Desktop/Dougaz/tools/shots/webp-" + f.replace(".webp","") + ".png" });
}
await b.close();
