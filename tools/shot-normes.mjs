import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "msedge", headless: true });
const p = await (await b.newContext({ viewport: { width: 1440, height: 1000 }, locale: "fr-FR" })).newPage();
await p.goto("http://localhost:3000/normes", { waitUntil: "networkidle" });
await p.waitForTimeout(800);
await p.screenshot({ path: "c:/Users/zenbook/Desktop/Dougaz/tools/shots/normes.png", fullPage: false });
await b.close();
console.log("ok");
