/**
 * Vérification du branchement Google Analytics, sans rien envoyer à Google.
 *
 * Le script gtag.js est bloqué au réseau. `window.dataLayer` se comporte alors
 * comme une file d'attente : tout ce que notre code demande à Google s'y empile
 * et rien ne part. On peut donc contrôler exactement ce qui serait envoyé -
 * l'identifiant, les paramètres, et surtout le NOMBRE de vues par navigation -
 * sans polluer les statistiques réelles avant la mise en ligne.
 *
 * Ce que ce test ne prouve pas : que Google reçoit bien. Ça se vérifie au
 * lancement, dans Rapports → Temps réel.
 */
import { chromium } from "playwright-core";

// Cible : `node <script>.mjs https://…` ou BASE_URL, sinon le poste local.
const BASE = (process.argv.find((a) => a.startsWith("http")) ??
  process.env.BASE_URL ??
  "http://localhost:3000").replace(/\/$/, "");
const ID_ATTENDU = process.env.NEXT_PUBLIC_GA_ID ?? "G-4T1K8X8302";

const b = await chromium.launch({ channel: "msedge", headless: true });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "fr-FR" });

// Rien ne doit atteindre Google, ni le script ni les collectes.
const bloques = [];
await ctx.route("**://*.googletagmanager.com/**", (r) => {
  bloques.push(r.request().url());
  r.abort();
});
await ctx.route("**://*.google-analytics.com/**", (r) => {
  bloques.push(r.request().url());
  r.abort();
});

const p = await ctx.newPage();

const file = () =>
  p.evaluate(() =>
    (window.dataLayer ?? []).map((a) =>
      Array.from(a).map((x) => (x instanceof Date ? "«date»" : x)),
    ),
  );
const vues = async () => (await file()).filter((e) => e[1] === "page_view").length;

const pb = [];
const verifier = (cond, msg) => {
  console.log(`  ${cond ? "ok  " : "NON "} ${msg}`);
  if (!cond) pb.push(msg);
};

// ---------------------------------------------- 1. Avant tout consentement
await p.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
await p.waitForTimeout(1200);
console.log("\nAvant consentement");
verifier((await file()).length === 0, "aucun appel en file");
verifier(bloques.length === 0, "aucune requête vers Google");

// ------------------------------------------------------ 2. Après acceptation
console.log("\nAprès acceptation");
await p.getByRole("button", { name: "Accepter" }).click();
await p.waitForTimeout(1500);

const apres = await file();
const config = apres.find((e) => e[0] === "config");
verifier(Boolean(config), "commande « config » envoyée");
verifier(config?.[1] === ID_ATTENDU, `identifiant ${config?.[1]} = ${ID_ATTENDU}`);
verifier(
  config?.[2]?.send_page_view === false,
  "send_page_view: false (sinon la page d'entrée compte double)",
);
verifier((await vues()) === 1, `1 vue de page (obtenu ${await vues()})`);
verifier(
  bloques.some((u) => u.includes(ID_ATTENDU)),
  "le script demandé porte bien l'identifiant",
);

// --------------------------------------- 3. Navigations internes successives
//
// Il faut CLIQUER, pas appeler goto(). Un goto recharge le document : dataLayer
// repart de zéro et l'on ne mesure plus rien du comportement d'application.
// C'est justement la navigation sans rechargement qui risque le double comptage.
console.log("\nNavigation interne (au clic)");
// Cibles choisies pour être liées depuis la page précédente : le menu principal
// est replié derrière un bouton, tous les liens ne sont pas atteignables partout.
for (const [cible, attendu] of [["/normes", 2], ["/normes/iso-9001", 3]]) {
  // Hors étagère 3D : le centre géométrique d'un lien de livre est à z=0,
  // derrière les dos projetés vers l'avant, et le clic automatisé y est
  // intercepté par le voisin. À la souris le survol sort le livre d'abord,
  // donc le cas ne se pose pas - mais un test doit viser une cible franche.
  await p.locator(`section a[href="${cible}"]`).last().click();
  await p.waitForURL(`**${cible}`, { timeout: 20000 });
  await p.waitForTimeout(1600);

  const rechargee = await p.evaluate(() => performance.getEntriesByType("navigation").length > 1);
  const n = await vues();
  verifier(
    n === attendu,
    `${cible} → ${n} vue(s) cumulées, attendu ${attendu}${rechargee ? " (page rechargée !)" : ""}`,
  );
}

// ------------------------------------------- 4. Le refus doit tout couper
console.log("\nAprès refus");
const ctx2 = await b.newContext({ viewport: { width: 1440, height: 900 } });
await ctx2.route("**://*.googletagmanager.com/**", (r) => r.abort());
await ctx2.route("**://*.google-analytics.com/**", (r) => r.abort());
const p2 = await ctx2.newPage();
await p2.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
await p2.getByRole("button", { name: "Refuser" }).click();
await p2.goto(BASE + "/normes", { waitUntil: "networkidle", timeout: 60000 });
await p2.waitForTimeout(1200);
const n2 = await p2.evaluate(() => (window.dataLayer ?? []).length);
verifier(n2 === 0, `file vide après refus (obtenu ${n2})`);

await b.close();

console.log("\n" + "-".repeat(56));
console.log(
  pb.length === 0
    ? "Branchement conforme. Aucun hit envoyé à Google pendant ce test."
    : `${pb.length} problème(s) :\n  • ${pb.join("\n  • ")}`,
);
