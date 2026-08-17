import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await (await b.newContext({ viewport: { width: 375, height: 800 } })).newPage();
for (const u of ["/normes/iso-9001", "/services/conseil-accompagnement"]) {
  await p.goto("http://localhost:3000" + u, { waitUntil: "networkidle" });
  const coupables = await p.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const out = [];
    document.querySelectorAll("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > w + 1 || r.left < -1) {
        out.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className?.toString?.() || "").slice(0, 90),
          left: Math.round(r.left), right: Math.round(r.right),
          txt: (el.textContent || "").trim().slice(0, 40),
        });
      }
    });
    return { largeur: w, scroll: document.documentElement.scrollWidth, out: out.slice(0, 6) };
  });
  console.log("\n=== " + u + "  (viewport " + coupables.largeur + ", scroll " + coupables.scroll + ")");
  coupables.out.forEach((c) => console.log(`  <${c.tag}> ${c.left}→${c.right}  .${c.cls}\n      « ${c.txt} »`));
}
await b.close();
