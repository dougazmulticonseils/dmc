import { chromium } from "playwright-core";
const url = "https://mart-learned-bulletin-turned.trycloudflare.com";
const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await (await b.newContext()).newPage();
for (const path of ["/", "/formations", "/normes/iso-22716", "/keystatic"]) {
  let ok = false;
  for (let t = 0; t < 3 && !ok; t++) {
    try {
      const r = await p.goto(url + path, { waitUntil: "domcontentloaded", timeout: 60000 });
      console.log(path.padEnd(22) + r.status() + "  " + (await p.title()).slice(0, 44));
      ok = true;
    } catch { await p.waitForTimeout(4000); }
  }
  if (!ok) console.log(path.padEnd(22) + "ECHEC");
}
await b.close();
