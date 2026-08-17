/**
 * Capture d'écrans pleine page des sites concurrents + références internationales.
 * Sortie : ../research/screenshots/<categorie>/<site>__<page>.png
 *
 * Usage :  node capture.mjs            (tout)
 *          node capture.mjs 03-normes  (une seule catégorie)
 */
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "..", "research", "screenshots");

/* ------------------------------------------------------------------ */
/*  Pages à capturer — uniquement celles pertinentes pour le projet DMC */
/* ------------------------------------------------------------------ */
const TARGETS = [

/* ===== 01 — LANDING / PAGE D'ACCUEIL ============================== */
{ cat:"01-landing", site:"premiere-consulting", name:"accueil",  url:"https://premiere-consulting.tn/", mobile:true },
{ cat:"01-landing", site:"alliance-tunisie",    name:"accueil",  url:"https://alliance-tunisie.com/", mobile:true },
{ cat:"01-landing", site:"les-specialistes",    name:"accueil",  url:"https://lesspecialistes.com.tn/", mobile:true },
{ cat:"01-landing", site:"prevention-plus",     name:"accueil",  url:"https://www.prevention-plus.com/", mobile:true },
{ cat:"01-landing", site:"karray-group",        name:"accueil",  url:"https://karray-group.com/", mobile:true },
{ cat:"01-landing", site:"sac-consulting",      name:"accueil",  url:"https://www.sac-consulting.com/", mobile:true },
{ cat:"01-landing", site:"inter-gts",           name:"accueil",  url:"https://www.inter-gts.com/", mobile:true },
{ cat:"01-landing", site:"INTL-mckinsey",       name:"accueil",  url:"https://www.mckinsey.com/" },
{ cat:"01-landing", site:"INTL-bcg",            name:"accueil",  url:"https://www.bcg.com/" },
{ cat:"01-landing", site:"INTL-bain",           name:"accueil",  url:"https://www.bain.com/" },
{ cat:"01-landing", site:"INTL-afnor",          name:"accueil-competences", url:"https://competences.afnor.org/" },
{ cat:"01-landing", site:"INTL-bureau-veritas", name:"accueil",  url:"https://www.bureauveritas.fr/" },

/* ===== 02 — SERVICES (hub + détail) =============================== */
{ cat:"02-services", site:"premiere-consulting", name:"hub-services",        url:"https://premiere-consulting.tn/services/" },
{ cat:"02-services", site:"premiere-consulting", name:"detail-audit-conformite", url:"https://premiere-consulting.tn/audit-de-conformite-reglementaire/" },
{ cat:"02-services", site:"sac-consulting",      name:"hub-services",        url:"https://www.sac-consulting.com/nos-services/" },
{ cat:"02-services", site:"sac-consulting",      name:"hub-certifications",  url:"https://www.sac-consulting.com/certifications-internationales/" },
{ cat:"02-services", site:"inter-gts",           name:"accompagnement-certification", url:"https://www.inter-gts.com/accompagnement-pour-la-certification/" },
{ cat:"02-services", site:"inter-gts",           name:"qualite",             url:"https://www.inter-gts.com/qualite/" },
{ cat:"02-services", site:"les-specialistes",    name:"assistance",          url:"https://lesspecialistes.com.tn/assistance.html" },
{ cat:"02-services", site:"les-specialistes",    name:"audit",               url:"https://lesspecialistes.com.tn/audit.html" },
{ cat:"02-services", site:"prevention-plus",     name:"bureau-etudes",       url:"https://www.prevention-plus.com/bureau-detudes/" },
{ cat:"02-services", site:"karray-group",        name:"consulting-qhse",     url:"https://karray-group.com/consulting/management-qhse/" },
{ cat:"02-services", site:"alliance-tunisie",    name:"consulting",          url:"https://alliance-tunisie.com/consulting/" },
{ cat:"02-services", site:"INTL-mckinsey",       name:"capabilities-operations", url:"https://www.mckinsey.com/capabilities/operations/how-we-help-clients" },
{ cat:"02-services", site:"INTL-bcg",            name:"capabilities",        url:"https://www.bcg.com/capabilities" },

/* ===== 03 — PAGES NORME (le modèle de nos /normes/*) ============== */
{ cat:"03-normes", site:"sac-consulting",  name:"iso-9001",   url:"https://www.sac-consulting.com/certification-iso-9001/" },
{ cat:"03-normes", site:"sac-consulting",  name:"iso-14001",  url:"https://www.sac-consulting.com/certification-iso-14001/" },
{ cat:"03-normes", site:"sac-consulting",  name:"iso-45001",  url:"https://www.sac-consulting.com/certification-iso-45001/" },
{ cat:"03-normes", site:"sac-consulting",  name:"iso-22000",  url:"https://www.sac-consulting.com/certification-iso-22000/" },
{ cat:"03-normes", site:"sac-consulting",  name:"iso-13485",  url:"https://www.sac-consulting.com/certification-iso-13485/" },
{ cat:"03-normes", site:"sac-consulting",  name:"certification-rse", url:"https://www.sac-consulting.com/certification-rse/" },
{ cat:"03-normes", site:"prevention-plus", name:"iso-45001",  url:"https://www.prevention-plus.com/sante-securite-au-travail/accompagnement/iso-45001/" },
{ cat:"03-normes", site:"prevention-plus", name:"iso-14001",  url:"https://www.prevention-plus.com/environnement/accompagnement/mise-en-place-iso-14001/" },
{ cat:"03-normes", site:"karray-group",    name:"iso-22000",  url:"https://karray-group.com/iso22000/" },
{ cat:"03-normes", site:"karray-group",    name:"smi-qhse",   url:"https://karray-group.com/systeme-management-integre-qhse/" },
{ cat:"03-normes", site:"INTL-bureau-veritas", name:"iso-9001",  url:"https://www.bureauveritas.fr/besoin/certification-iso-9001" },
{ cat:"03-normes", site:"INTL-bureau-veritas", name:"iso-22716", url:"https://www.bureauveritas.fr/besoin/certification-iso-22716" },
{ cat:"03-normes", site:"INTL-sgs",        name:"formation-iso-9001", url:"https://www.sgs.com/fr-tn/service-groups/formation-iso-9001" },

/* ===== 04 — FORMATIONS (catalogue + fiche) ======================== */
{ cat:"04-formations", site:"alliance-tunisie", name:"catalogue",        url:"https://alliance-tunisie.com/nos-formations/" },
{ cat:"04-formations", site:"alliance-tunisie", name:"sessions-en-cours",url:"https://alliance-tunisie.com/nos-formations/formations-en-cours/" },
{ cat:"04-formations", site:"alliance-tunisie", name:"module-qualite",   url:"https://alliance-tunisie.com/modules/gestion-de-la-qualite/" },
{ cat:"04-formations", site:"karray-group",     name:"catalogue",        url:"https://karray-group.com/liste-des-formations/" },
{ cat:"04-formations", site:"karray-group",     name:"fiche-iso-9001-lead-implementer", url:"https://karray-group.com/formations/iso-9001-lead-impelenter/" },
{ cat:"04-formations", site:"karray-group",     name:"fiche-iso-45001",  url:"https://karray-group.com/formations/iso-45001-lead-impelenter/" },
{ cat:"04-formations", site:"inter-gts",        name:"catalogue",        url:"https://www.inter-gts.com/nos-formation/" },
{ cat:"04-formations", site:"inter-gts",        name:"boutique-prix",    url:"https://www.inter-gts.com/shop/" },
{ cat:"04-formations", site:"inter-gts",        name:"fiche-produit-iso-9001", url:"https://www.inter-gts.com/produit/lead-implementer-iso-90012015/" },
{ cat:"04-formations", site:"prevention-plus",  name:"inter-entreprises",url:"https://www.prevention-plus.com/formations/formation-interentreprises/" },
{ cat:"04-formations", site:"sac-consulting",   name:"nos-formations",   url:"https://www.sac-consulting.com/nos-formations/" },
{ cat:"04-formations", site:"premiere-consulting", name:"formations",    url:"https://premiere-consulting.tn/formations/" },
{ cat:"04-formations", site:"INTL-afnor",       name:"fiche-iso-9001-v2026", url:"https://competences.afnor.org/formations/norme-iso-9001-v2026" },
{ cat:"04-formations", site:"INTL-afnor",       name:"parcours-transition-iso-9001", url:"https://competences.afnor.org/formations/parcours-transition-iso-9001" },

/* ===== 05 — RÉFÉRENCES / PREUVE ================================== */
{ cat:"05-references", site:"alliance-tunisie", name:"nos-references", url:"https://alliance-tunisie.com/nos-references/" },
{ cat:"05-references", site:"alliance-tunisie", name:"clients",        url:"https://alliance-tunisie.com/clients/" },
{ cat:"05-references", site:"sac-consulting",   name:"nos-references", url:"https://www.sac-consulting.com/nos-references/" },
{ cat:"05-references", site:"karray-group",     name:"partenaires",    url:"https://karray-group.com/liste-partenaires/" },
{ cat:"05-references", site:"karray-group",     name:"certification-verification", url:"https://karray-group.com/certification/" },
{ cat:"05-references", site:"alliance-tunisie", name:"galerie",        url:"https://alliance-tunisie.com/galerie/" },

/* ===== 06 — À PROPOS / ÉQUIPE / EXPERT =========================== */
{ cat:"06-a-propos", site:"inter-gts",        name:"fondateur",   url:"https://www.inter-gts.com/qui-est-le-fondateur-digts/" },
{ cat:"06-a-propos", site:"inter-gts",        name:"a-propos",    url:"https://www.inter-gts.com/igts-a-propos/" },
{ cat:"06-a-propos", site:"alliance-tunisie", name:"presentation",url:"https://alliance-tunisie.com/presentation/" },
{ cat:"06-a-propos", site:"alliance-tunisie", name:"formateurs",  url:"https://alliance-tunisie.com/formateurs/" },
{ cat:"06-a-propos", site:"karray-group",     name:"formateurs",  url:"https://karray-group.com/formateurs/" },
{ cat:"06-a-propos", site:"INTL-mckinsey",    name:"about-us",    url:"https://www.mckinsey.com/about-us/overview" },

/* ===== 07 — FORMULAIRES : contact / devis / inscription ========== */
{ cat:"07-formulaires", site:"inter-gts",           name:"devis",            url:"https://www.inter-gts.com/devis/" },
{ cat:"07-formulaires", site:"inter-gts",           name:"devis-sur-mesure", url:"https://www.inter-gts.com/devis-sur-mesure/" },
{ cat:"07-formulaires", site:"inter-gts",           name:"contact",          url:"https://www.inter-gts.com/contact/" },
{ cat:"07-formulaires", site:"karray-group",        name:"inscription-qhse", url:"https://karray-group.com/formulaire-dinscription-qhse/" },
{ cat:"07-formulaires", site:"karray-group",        name:"contact",          url:"https://karray-group.com/contact/" },
{ cat:"07-formulaires", site:"alliance-tunisie",    name:"inscription",      url:"https://alliance-tunisie.com/inscription/" },
{ cat:"07-formulaires", site:"alliance-tunisie",    name:"contact",          url:"https://alliance-tunisie.com/contactez_nous/" },
{ cat:"07-formulaires", site:"premiere-consulting", name:"contact",          url:"https://premiere-consulting.tn/contact/" },
{ cat:"07-formulaires", site:"sac-consulting",      name:"contact",          url:"https://www.sac-consulting.com/contact/" },
{ cat:"07-formulaires", site:"prevention-plus",     name:"contact",          url:"https://www.prevention-plus.com/contact/" },

/* ===== 08 — BLOG / ACTUALITÉS / VEILLE =========================== */
{ cat:"08-blog-veille", site:"premiere-consulting", name:"actualites",      url:"https://premiere-consulting.tn/actualites/" },
{ cat:"08-blog-veille", site:"premiere-consulting", name:"veille-reglementaire", url:"https://premiere-consulting.tn/veille-reglementaire/" },
{ cat:"08-blog-veille", site:"prevention-plus",     name:"actualites",      url:"https://www.prevention-plus.com/actualites/" },
{ cat:"08-blog-veille", site:"prevention-plus",     name:"veille-hse",      url:"https://www.prevention-plus.com/veille-reglementaire-hse/" },
{ cat:"08-blog-veille", site:"prevention-plus",     name:"espace-documents",url:"https://www.prevention-plus.com/espace-documents/" },
{ cat:"08-blog-veille", site:"inter-gts",           name:"blog",            url:"https://www.inter-gts.com/blog/" },
{ cat:"08-blog-veille", site:"alliance-tunisie",    name:"publications",    url:"https://alliance-tunisie.com/publications/" },
{ cat:"08-blog-veille", site:"alliance-tunisie",    name:"ressources",      url:"https://alliance-tunisie.com/ressources/" },

/* ===== 09 — FAQ ================================================== */
{ cat:"09-faq", site:"les-specialistes",     name:"formation-avec-faq", url:"https://lesspecialistes.com.tn/formation.html" },
{ cat:"09-faq", site:"les-specialistes",     name:"ingenierie",         url:"https://lesspecialistes.com.tn/ingenierie.html" },
{ cat:"09-faq", site:"INTL-bureau-veritas",  name:"iso-45001-faq",      url:"https://www.bureauveritas.fr/besoin/certification-iso-45001" },
];

/* ------------------------------------------------------------------ */
/*  Utilitaires                                                        */
/* ------------------------------------------------------------------ */
const COOKIE_TEXTS = [
  "Tout accepter","Accepter tout","J'accepte","Accepter","Accept all","Accept All",
  "I accept","Got it","OK","Continuer sans accepter","Autoriser tous les cookies"
];

async function dismissBanners(page){
  for(const t of COOKIE_TEXTS){
    try{
      const btn = page.getByRole("button", { name: t, exact:false }).first();
      if(await btn.isVisible({ timeout: 400 })){ await btn.click({ timeout: 1500 }); await page.waitForTimeout(600); return; }
    }catch{}
  }
  // Bandeaux courants par sélecteur
  for(const sel of ["#onetrust-accept-btn-handler",".cc-allow","#cookie_action_close_header",
                    ".cmplz-accept",".moove-gdpr-infobar-allow-all","#wt-cli-accept-all-btn"]){
    try{
      const el = page.locator(sel).first();
      if(await el.isVisible({ timeout: 300 })){ await el.click({ timeout: 1500 }); await page.waitForTimeout(600); return; }
    }catch{}
  }
}

async function autoScroll(page){
  await page.evaluate(async () => {
    await new Promise(res => {
      let y = 0;
      const step = 600;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        y += step;
        if(y >= document.body.scrollHeight + 1200){ clearInterval(timer); res(); }
      }, 90);
    });
  });
  await page.waitForTimeout(900);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

async function freeze(page){
  // Stoppe carrousels/animations pour une capture nette et reproductible
  await page.addStyleTag({ content: `
    *,*::before,*::after{ animation-play-state:paused !important; transition:none !important; }
    [class*="marquee"],[class*="ticker"]{ animation:none !important; }
  `}).catch(()=>{});
}

const filter = process.argv[2] || null;
const list = filter ? TARGETS.filter(t => t.cat.startsWith(filter)) : TARGETS;

/* ------------------------------------------------------------------ */
/*  Exécution                                                          */
/* ------------------------------------------------------------------ */
const manifest = [];
const browser = await chromium.launch({ channel: "msedge", headless: true });

console.log(`\n${list.length} pages à capturer\n`);
let i = 0;

for(const t of list){
  i++;
  const dir = path.join(OUT, t.cat);
  fs.mkdirSync(dir, { recursive: true });
  const base = `${t.site}__${t.name}`;
  const file = path.join(dir, base + ".png");
  const rec = { ...t, file: path.relative(path.resolve(__dirname,".."), file).replace(/\\/g,"/") };

  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    locale: "fr-FR",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    ignoreHTTPSErrors: true
  });
  const page = await ctx.newPage();

  try{
    const resp = await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    rec.status = resp ? resp.status() : 0;
    await page.waitForTimeout(1500);
    await dismissBanners(page);
    await autoScroll(page);
    await freeze(page);
    rec.title = (await page.title()).slice(0, 120);
    rec.height = await page.evaluate(() => document.body.scrollHeight);
    await page.screenshot({ path: file, fullPage: true, timeout: 60000 });
    rec.ok = true;
    console.log(`[${String(i).padStart(2)}/${list.length}] OK   ${t.cat}/${base}  (${rec.status}, ${rec.height}px)`);
  }catch(e){
    rec.ok = false;
    rec.error = String(e.message).split("\n")[0].slice(0,140);
    console.log(`[${String(i).padStart(2)}/${list.length}] FAIL ${t.cat}/${base}  — ${rec.error}`);
  }

  // Version mobile pour les pages d'accueil
  if(t.mobile && rec.ok){
    try{
      const mfile = path.join(dir, base + "--mobile.png");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(1200);
      await autoScroll(page);
      await page.screenshot({ path: mfile, fullPage: true, timeout: 60000 });
      rec.mobileFile = path.relative(path.resolve(__dirname,".."), mfile).replace(/\\/g,"/");
      console.log(`        + mobile`);
    }catch(e){ console.log(`        ! mobile échoué`); }
  }

  manifest.push(rec);
  await ctx.close();
  await new Promise(r => setTimeout(r, 700)); // politesse
}

await browser.close();

fs.mkdirSync(path.resolve(__dirname,"..","research"), { recursive:true });
fs.writeFileSync(
  path.resolve(__dirname,"..","research","manifest.json"),
  JSON.stringify({ generated: new Date().toISOString(), items: manifest }, null, 2),
  "utf8"
);

const ok = manifest.filter(m=>m.ok).length;
console.log(`\nTerminé : ${ok}/${manifest.length} captures réussies.`);
if(ok < manifest.length){
  console.log("Échecs :");
  manifest.filter(m=>!m.ok).forEach(m => console.log("  - " + m.url + " → " + m.error));
}
