/**
 * Génère research/index.html : une planche-contact pour parcourir toutes les captures.
 * Usage : node build-index.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.join(ROOT, "research");
const manifest = JSON.parse(fs.readFileSync(path.join(RESEARCH, "manifest.json"), "utf8"));

const CATS = {
  "01-landing":     { t:"Pages d'accueil", d:"Structure du hero, ordre des blocs, preuve sociale, CTA principal. Comparer la promesse en 3 secondes." },
  "02-services":    { t:"Services (hub + détail)", d:"Modèle pour nos /services/* : comment ils découpent l'offre et relient hub → détail." },
  "03-normes":      { t:"Pages norme", d:"Le modèle direct de nos /normes/* — la brique SEO n°1 du projet. Observer la structure des H2 et la FAQ." },
  "04-formations":  { t:"Formations (catalogue + fiche)", d:"Modèle pour /formations : filtres, durées, prix, programme, bouton d'inscription." },
  "05-references":  { t:"Références & preuve", d:"Murs de logos, compteurs, témoignages, vérification d'attestation. Le bloc le plus convaincant d'un site de conseil." },
  "06-a-propos":    { t:"À propos / Expert", d:"Comment ils présentent (ou pas) les personnes. Notre différenciateur : l'expert nommé et accrédité." },
  "07-formulaires": { t:"Formulaires", d:"Contact, devis, inscription. Nombre de champs, qualification, mise en page." },
  "08-blog-veille": { t:"Blog / Actualités / Veille", d:"Listing d'articles, espace documents, portails de veille réglementaire." },
  "09-faq":         { t:"FAQ", d:"Rare chez les concurrents tunisiens — d'où l'opportunité (conversion + citations IA)." }
};

const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

const byCat = {};
manifest.items.forEach(i => { (byCat[i.cat] = byCat[i.cat] || []).push(i); });

const sites = [...new Set(manifest.items.map(i => i.site))].sort();

let cards = "";
Object.keys(byCat).sort().forEach(cat => {
  const meta = CATS[cat] || { t:cat, d:"" };
  const items = byCat[cat].filter(i => i.ok);
  const failed = byCat[cat].filter(i => !i.ok);
  cards += `<section class="cat" id="${esc(cat)}">
    <h2><span class="badge">${esc(cat.split("-")[0])}</span>${esc(meta.t)} <span class="count">${items.length}</span></h2>
    <p class="cat-desc">${esc(meta.d)}</p>
    <div class="grid">`;
  items.forEach(i => {
    const intl = i.site.startsWith("INTL-");
    cards += `<figure class="shot${intl ? " intl" : ""}" data-site="${esc(i.site)}">
      <a href="${esc(i.file)}" target="_blank" rel="noopener">
        <div class="thumb"><img loading="lazy" src="${esc(i.file)}" alt="${esc(i.site)} — ${esc(i.name)}"></div>
      </a>
      <figcaption>
        <strong>${esc(i.site.replace("INTL-",""))}</strong>${intl ? '<span class="tag">international</span>' : ''}
        <span class="pname">${esc(i.name)}</span>
        <span class="meta">${i.height ? i.height + " px de haut" : ""}</span>
        <a class="src" href="${esc(i.url)}" target="_blank" rel="noopener">page en ligne ↗</a>
        ${i.mobileFile ? `<a class="src" href="${esc(i.mobileFile)}" target="_blank" rel="noopener">version mobile ↗</a>` : ""}
      </figcaption>
    </figure>`;
  });
  cards += `</div>`;
  if(failed.length){
    cards += `<p class="failed">Non capturées : ${failed.map(f => esc(f.site + "/" + f.name)).join(", ")}</p>`;
  }
  cards += `</section>`;
});

const nav = Object.keys(byCat).sort()
  .map(c => `<a href="#${esc(c)}">${esc((CATS[c]||{t:c}).t)}</a>`).join("");

const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Planche-contact concurrents — Projet DMC</title>
<style>
:root{--ink-900:#0B2239;--ink-500:#475569;--ink-300:#94A3B8;--green-700:#047857;--green-50:#ECFDF5;
      --surface:#fff;--surface-2:#F6F8FA;--border:#E2E8F0}
@media(prefers-color-scheme:dark){:root{--ink-900:#E8EEF4;--ink-500:#A3B2C2;--ink-300:#6B7C8E;
      --green-700:#10B981;--green-50:#0C2C24;--surface:#0D1620;--surface-2:#131E2A;--border:#243444}}
*{box-sizing:border-box}
body{margin:0;background:var(--surface-2);color:var(--ink-500);
     font:400 16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
h1,h2{color:var(--ink-900);margin:0}
header{background:var(--ink-900);color:#fff;padding:32px 28px;border-bottom:4px solid var(--green-700)}
@media(prefers-color-scheme:dark){header{background:#081019}}
header h1{color:#fff;font-size:27px;margin-bottom:8px}
@media(prefers-color-scheme:dark){header h1{color:#E8EEF4}}
header p{color:#B7C6D4;margin:0;max-width:80ch}
@media(prefers-color-scheme:dark){header p{color:#8CA0B4}}
nav{position:sticky;top:0;z-index:10;background:var(--surface);border-bottom:1px solid var(--border);
    padding:10px 28px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
nav a{color:var(--ink-500);text-decoration:none;font-size:14px;padding:6px 11px;border-radius:99px;border:1px solid var(--border)}
nav a:hover{color:var(--ink-900);border-color:var(--ink-300)}
#filter{margin-left:auto;padding:7px 12px;border:1px solid var(--border);border-radius:6px;
        background:var(--surface-2);color:var(--ink-900);font:inherit;font-size:14px}
main{padding:28px}
.cat{margin-bottom:52px}
.cat h2{font-size:22px;display:flex;align-items:center;gap:10px;margin-bottom:6px}
.badge{background:var(--green-700);color:#fff;font-size:13px;font-weight:700;border-radius:99px;
       width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;flex:none}
.count{font-size:13px;font-weight:400;color:var(--ink-300)}
.cat-desc{margin:0 0 18px;max-width:80ch;font-size:15px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.shot{margin:0;background:var(--surface);border:1px solid var(--border);border-radius:8px;overflow:hidden;
      box-shadow:0 1px 2px rgba(11,34,57,.06);transition:box-shadow .15s,border-color .15s}
.shot:hover{box-shadow:0 4px 16px rgba(11,34,57,.10);border-color:var(--ink-300)}
.shot.intl{border-left:3px solid var(--green-700)}
.thumb{height:280px;overflow:hidden;background:var(--surface-2);border-bottom:1px solid var(--border)}
.thumb img{width:100%;display:block}
figcaption{padding:12px 14px;font-size:13.5px;display:flex;flex-direction:column;gap:2px}
figcaption strong{color:var(--ink-900);font-size:14.5px}
.tag{display:inline-block;background:var(--green-50);color:var(--green-700);font-size:11px;font-weight:600;
     padding:1px 7px;border-radius:99px;width:fit-content;margin:2px 0}
.pname{color:var(--ink-500)}
.meta{color:var(--ink-300);font-size:12.5px}
.src{color:var(--green-700);text-decoration:none;font-size:12.5px}
.src:hover{text-decoration:underline}
.failed{font-size:13px;color:var(--ink-300);margin-top:14px}
</style></head><body>
<header>
  <h1>Planche-contact — sites concurrents &amp; références</h1>
  <p>${manifest.items.filter(i=>i.ok).length} pages capturées en pleine hauteur le ${new Date(manifest.generated).toLocaleDateString("fr-FR")},
     classées par type de page. Cliquez une vignette pour ouvrir la capture complète.
     Les cartes bordées de vert sont des références internationales (McKinsey, BCG, Bain, AFNOR, Bureau Veritas, SGS).</p>
</header>
<nav>${nav}
  <select id="filter"><option value="">Tous les sites</option>${sites.map(s=>`<option value="${esc(s)}">${esc(s.replace("INTL-","🌍 "))}</option>`).join("")}</select>
</nav>
<main>${cards}</main>
<script>
document.getElementById("filter").addEventListener("change", function(){
  const v = this.value;
  document.querySelectorAll(".shot").forEach(function(el){
    el.style.display = (!v || el.dataset.site === v) ? "" : "none";
  });
  document.querySelectorAll(".cat").forEach(function(sec){
    const any = sec.querySelector('.shot:not([style*="none"])');
    sec.style.display = any ? "" : "none";
  });
});
</script>
</body></html>`;

fs.writeFileSync(path.join(RESEARCH, "index.html"), html, "utf8");
console.log("research/index.html généré — " + manifest.items.filter(i=>i.ok).length + " captures.");
