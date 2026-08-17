/**
 * Mesure des Core Web Vitals sur le build de production.
 * Usage : node perf.mjs [https://…]   — sans cible, `npm start` sur :3000
 *
 * Les seuils appliqués sont ceux du PRD §9 : LCP < 2,5 s, CLS < 0,1.
 * La mesure se fait en 4G bridée et CPU ralentie ×4, pour approcher un
 * Android d'entrée de gamme — le terminal majoritaire du trafic B2B tunisien.
 */
import { chromium } from "playwright-core";

// Cible : `node perf.mjs https://…` ou BASE_URL, sinon le poste local.
const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");

const PAGES = [
  "/",
  "/normes",
  "/normes/iso-22716",
  "/formations",
  "/formations/iso-9001-mise-en-oeuvre",
  "/ressources/transition-iso-9001-2026",
  "/devis",
];

const b = await chromium.launch({ channel: "msedge", headless: true });
const resultats = [];

for (const url of PAGES) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: "fr-FR" });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);

  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    downloadThroughput: (4 * 1024 * 1024) / 8, // 4 Mb/s
    uploadThroughput: (1 * 1024 * 1024) / 8,
    latency: 150,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

  let poids = 0;
  page.on("response", async (r) => {
    try {
      const l = (await r.allHeaders())["content-length"];
      if (l) poids += Number(l);
    } catch {}
  });

  await page.goto(BASE + url, { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(3500);

  const vitals = await page.evaluate(
    () =>
      new Promise((res) => {
        let lcp = 0,
          cls = 0;
        new PerformanceObserver((l) => {
          const e = l.getEntries();
          lcp = e[e.length - 1].startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries())
            if (!e.hadRecentInput) cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });

        setTimeout(() => {
          const nav = performance.getEntriesByType("navigation")[0];
          res({
            lcp: Math.round(lcp),
            cls: +cls.toFixed(3),
            ttfb: Math.round(nav?.responseStart ?? 0),
            dcl: Math.round(nav?.domContentLoadedEventEnd ?? 0),
          });
        }, 800);
      }),
  );

  resultats.push({ url, ...vitals, poids: Math.round(poids / 1024) });
  await ctx.close();
}

await b.close();

console.log(
  "\n" +
    "page".padEnd(40) +
    "LCP".padStart(8) +
    "CLS".padStart(8) +
    "TTFB".padStart(8) +
    "poids".padStart(9),
);
console.log("-".repeat(73));
let ko = 0;
for (const r of resultats) {
  const alerteLcp = r.lcp > 2500 ? " !" : "  ";
  const alerteCls = r.cls > 0.1 ? " !" : "  ";
  if (r.lcp > 2500 || r.cls > 0.1) ko++;
  console.log(
    r.url.padEnd(40) +
      (r.lcp + "ms" + alerteLcp).padStart(8) +
      (r.cls + alerteCls).padStart(8) +
      (r.ttfb + "ms").padStart(8) +
      (r.poids + " Ko").padStart(9),
  );
}
console.log(
  `\n${resultats.length - ko}/${resultats.length} pages sous les seuils (LCP < 2500 ms, CLS < 0,1), en 4G bridee et CPU x4.`,
);
