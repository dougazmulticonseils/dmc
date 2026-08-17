# PRD — Site web Dougaz Multi Conseils

Version **0.2** (draft, pre-kickoff) · mis à jour le 2026-08-05
**Status:** everything marked 🔴 is an assumption to validate in discovery. Update this doc after the kickoff
and get it signed — it becomes the scope reference for change requests.

**v0.2 integrates:** the 9-competitor analysis ([06](06-competitive-analysis.md)), the SEO plan
([07](07-seo-strategy.md)), the design guide ([08](08-ui-ux-visual-identity.md)) and the screenshot
findings ([research/OBSERVATIONS.md](../research/OBSERVATIONS.md)).
**Still missing:** the client's answers to [02-discovery.md](02-discovery.md) — every 🔴 below.

---

## 1. Problem statement

DMC has 16 years of activity, 100+ clients, and an accredited founder-auditor — and **zero web presence**.
A prospect who hears the name has no way to verify the firm, compare it to Première Consulting, or contact it
outside of a Gmail address. Business today depends entirely on word of mouth and LinkedIn, which caps growth
and is invisible to buyers running a search or a tender shortlist.

**Positioning the site must express** (draft, validate in kickoff — see [06 §5](06-competitive-analysis.md)):

> **DMC est le cabinet tunisien pour les normes que les autres ne couvrent pas.**
> Depuis 2009, 100+ organisations certifiées, dirigé par Sami Dougaz — auditeur et formateur accrédité
> IRCA/CQI et AFAQ AFNOR. Qualité, environnement, sécurité, agroalimentaire — **plus** cosmétiques
> (ISO 22716), dispositifs médicaux (ISO 13485), organismes de formation (ISO 21001), énergie et
> anti-corruption.

Two things follow from this and drive the whole document: **the named accredited expert** (no competitor
does it — the only attempt in the field is a photo-less justified paragraph) and the **four uncontested
standards**, which are also the only pages where a brand-new domain can rank in months rather than years.

## 2. Goals & non-goals

### Goals
| # | Goal | Metric | Target 🔴 |
|---|---|---|---|
| G1 | Generate qualified inbound leads | Devis requests / month | 5 |
| G2 | Establish credibility for deals already in progress | Bounce rate on service pages < 55%; time on page > 1min | — |
| G3 | Rank on the uncontested flagship standards | Page 1 FR/Tunisie on ISO 22716 · 13485 · 21001 · 37001 | at 4–6 months |
| G3b | Rank on competitive head terms | Top-10 on "certification ISO 9001 Tunisie" & co. | at 6–12 months, links permitting |
| G4 | Fill training sessions | Inscription requests / session | 🔴 |
| G5 | Give DMC an owned, professional identity | Pro email in use, GBP claimed | Launch |

G3/G3b are split deliberately: promising month-3 rankings on head terms is the classic way to lose a client
at month 4. See the timeline in [07 §1.3](07-seo-strategy.md).

### Non-goals (v1)
- E-commerce / online payment.
- A client portal or LMS.
- A proprietary SaaS tool (a RegWatch / IGTS-Veille equivalent) — 3 of 7 competitors have one; it's a
  product, not a page, and it belongs to a later phase.
- Being a content marketing machine — 1–2 pages/month is the realistic ceiling for a 2–10 person firm.

## 3. Users

| Persona | Who | What they need from the site | Entry point |
|---|---|---|---|
| **P1 — Responsable Qualité/QHSE** (primary) | RQ in a 50–500 person industrial/agri/pharma company, told to get certified | Does DMC know *my* standard? What's the process, how long, what does it cost me in effort? Proof it worked elsewhere | Google search on the standard |
| **P2 — Dirigeant / DG PME** | Decision-maker, non-specialist, needs certification for a client or a tender | Reassurance, seniority, references, "will this make me lose 6 months?" | Recommendation → checks the site |
| **P3 — RH / Responsable formation** | Buying training for a team | Catalogue, durées, programmes, sessions, attestation, devis | Google / directories |
| **P4 — Acheteur / appel d'offres** | Building a shortlist | Legal info, references, capabilities, downloadable dossier | Direct URL from a proposal |

**Design implication:** P1 and P3 arrive on *deep pages*, not the homepage. Every service, norme and
formation page must stand alone: explain who DMC is, prove it, and convert — without relying on the
homepage having been read. This is the single most important structural decision in the PRD.

## 4. Information architecture

⭐ = flagship page, uncontested niche, **build first** (see §12).

```
/                                   Accueil
/a-propos                           Le cabinet, histoire depuis 2009, méthode, chiffres
  /a-propos/sami-dougaz          ⭐ L'expert : portrait, parcours, accréditations IRCA/CQI + AFAQ AFNOR
                                    → le différenciateur n°1, aucun concurrent n'a l'équivalent
/services                           Hub — 4 pillars
  /services/conseil-accompagnement  Accompagnement à la certification
  /services/audit                   Audit & évaluation (audits à blanc, internes, fournisseurs)
  /services/formation               Formation (hub → catalogue)
  /services/veille-normative        Veille & transitions normatives
/normes                             Hub — one page per standard (THE SEO ENGINE)
  /normes/iso-9001                  Qualité
  /normes/iso-14001                 Environnement
  /normes/iso-45001                 Santé & sécurité au travail
  /normes/iso-22000                 Sécurité alimentaire
  /normes/iso-50001                 Énergie
  /normes/iso-22716              ⭐ BPF cosmétiques — demande subventionnée (GIZ/UNIDO), 0 concurrent local
  /normes/iso-13485              ⭐ Dispositifs médicaux — pression MDR sur la sous-traitance tunisienne
  /normes/iso-21001              ⭐ Organismes de formation — des centaines de centres, 0 contenu
  /normes/iso-37001              ⭐ Anti-corruption — exigé en marchés publics et projets bailleurs
  /normes/rse                       RSE / ACESIA
/formations                         Catalogue (filtrable par domaine, durée, modalité)
  /formations/[slug]                Fiche formation (voir §5.3)
  /formations/calendrier            Sessions à venir 🔴 (only if inter-entreprises exist)
/ressources                         Hub des guides de fond — pilier SEO et citations IA
  /ressources/transition-iso-9001-2026        ⭐ le pari de timing : à publier à M+1, pas plus tard
  /ressources/financer-certification-iso-tunisie ⭐ PNQ, GIZ CQE, CNFCPP… 🔴 schemes à vérifier
  /ressources/[slug]                Autres guides (étapes, durées, coûts, audit interne vs à blanc…)
/references                         Logos clients + secteurs + témoignages + cas clients + missions récentes
/actualites                         Veille & actualités courtes
  /actualites/[slug]
/contact                            Formulaire court + coordonnées + carte
/devis                              Formulaire de demande de devis qualifié
/mentions-legales · /confidentialite
```

**Why `/ressources` is separate from `/actualites`:** guides are evergreen, long, and are the pages that get
cited by AI answers and linked to; news items are short and decay. Mixing them buries the assets.
`/actualites` may be dropped entirely if no one commits to publishing (🔴 Q30).

**URL rules:** French, lowercase, hyphenated, no dates in URLs, no `/fr/` prefix if FR is the only language
at launch (add prefixes only when a second language ships — plan the routing for it now).

**Internal linking (non-negotiable, it *is* the SEO strategy):** every page linked from ≥2 others with
descriptive anchor text; every `/normes/*` links to its related formations, a `/ressources` guide and a case
study; the `Normes` nav dropdown lists all 10 standards. See [07 §2.3](07-seo-strategy.md).

**Nav (max 6 items):** Le cabinet · Services · Normes · Formations · Références · Contact
\+ persistent CTA button **« Demander un devis »** 🔴 (or « S'inscrire » if training dominates revenue — Q11/Q12).

## 5. Page specs

### 5.1 Accueil
| Order | Section | Content | Notes |
|---|---|---|---|
| 1 | Hero **statique** | H1 with the standards + Tunisia, 1-line subhead, 2 CTAs (Demander un devis / Voir les formations) | No carousel. One promise. |
| 2 | Bandeau logos normes | ISO 9001/14001/45001/22000/50001/22716/13485… | Instant recognition |
| 3 | 4 piliers de services | Icon + title + 1 line + link | Links to hubs |
| 4 | Preuve chiffrée | 2009 · 100+ clients · X certifications obtenues · X personnes formées | 🔴 validated numbers. **Static, server-rendered** — 2 competitors ship counters displaying "00" |
| 5 | **L'expert** | Portrait réel + bio courte + **badges d'accréditation** IRCA/CQI + AFAQ AFNOR | **The differentiator.** Link to `/a-propos/sami-dougaz` |
| 6 | Mur de logos clients | 12–40 logos, grayscale → color on hover, taille optique homogène | 🔴 needs authorizations |
| 7 | **Missions récentes** | 3–6 items : secteur · norme · durée · résultat (anonymisable) | Prouve l'activité, se met à jour tout seul. Repris des Spécialistes |
| 8 | Formations à la une | 3–6 cards + link to catalogue | |
| 9 | Témoignages | 3 quotes, name/role/company + **lien LinkedIn vérifiable** | 🔴. Le lien LinkedIn vaut 10× une citation anonyme |
| 10 | Notre méthode | 5 steps: diagnostic → plan → mise en œuvre → audit à blanc → certification | Removes the "how long / how hard" fear |
| 11 | Ressources / actualités | 3 latest | |
| 12 | CTA final + footer | Coordonnées complètes (NAP identique au GBP), 4 services, 10 normes, réseaux, mentions | Footer = maillage interne + cohérence d'entité |

Target height 5 000–6 000 px desktop with a clear argumentative progression — competitors range from
3 548 px (dated) to 7 349 px (stacked without hierarchy). See [OBSERVATIONS §5](../research/OBSERVATIONS.md).

### 5.2 Page norme (template — the SEO workhorse, ×10)

```
H1   Certification ISO 22716 en Tunisie : accompagnement BPF cosmétiques
     ¶ intro 60–80 mots — répond à la requête immédiatement, pas de « Bienvenue »
H2   Qu'est-ce que la norme ? .................. définition extractible en 2–3 phrases
H2   Qui est concerné en Tunisie ? ............. secteurs, export UE/US, exigences clients
H2   Ce que la certification vous apporte ...... bénéfices concrets, pas d'adjectifs
H2   Notre démarche en 5 étapes ................ chaque étape : quoi, qui, combien de temps
H2   Combien de temps ? Combien ça coûte ? ..... ⚠️ AUCUN concurrent ne répond à ces 2 questions
H2   Financements et programmes d'appui ........ 🔴 GIZ CQE, PNQ… à vérifier avant publication
H2   Formations associées ...................... liens internes
H2   Questions fréquentes ...................... 5–8 Q/R réelles + JSON-LD FAQPage
     Formulaire de devis intégré en bas de page  ← pattern repris de SAC Consulting
     Bloc « À consulter également » : 3 autres normes + 1 cas client   ← repris de Bureau Veritas
```

900–1 400 mots. **One unique idea per page** — never reuse the same 300 words with the number swapped
(doorway pattern, gets de-indexed).

**No generic "ISO certified" badge images.** SAC puts one at the centre of its ISO 9001 page; DMC is not a
certification body and such a badge attests to nothing. Use the ISO standard wordmark or nothing.

### 5.3 Fiche formation (template)

Modelled on the AFNOR fiche ([capture](../research/screenshots/04-formations/INTL-afnor__fiche-iso-9001-v2026.png)),
simplified to DMC's scale:

- **Onglets ou sections** : Objectifs pédagogiques · Public concerné · Prérequis · Programme détaillé
- **Bandeau méta** : durée (h/j) · modalité · référence · niveau
- **Bascule INTER / INTRA / Sur-mesure** — 3 modes d'achat, 3 CTA différents
- **Le formateur** : nommé, avec ses accréditations (encore le différenciateur)
- **Méthode d'évaluation** et **attestation délivrée**
- **Tarif HT** 🔴 (seul Inter-GTS l'affiche localement — le faire est un signal de confiance)
- **Sessions disponibles** : tableau daté, lieu, places, bouton Inscription par ligne 🔴 (si inter existe)
- **Téléchargement du programme en PDF** — les acheteurs font circuler des PDF en interne
- CTA « Demander cette formation » + formations liées + norme associée
- JSON-LD `Course` (+ `CourseInstance` par session)

### 5.4 Références
Logo grid (filter by sector) + 3–5 case studies (contexte → problématique → intervention → résultat) +
testimonials with LinkedIn links + missions récentes feed.
**Fallback if no logo permission:** anonymized cards ("Groupe agroalimentaire, 400 salariés —
certification ISO 22000 en 8 mois"). Logos must carry context (secteur, norme obtenue), not sit unexplained.

### 5.5 Contact / Devis

**Contact** = short form, 5 fields max (nom, société, email, tél, message) + full coordinates + Google Maps
+ hours + tap-to-call and WhatsApp links.

**Devis** = qualifying form, grouped in 3 steps:
1. *Votre entreprise* — société, secteur, effectif
2. *Votre besoin* — **norme(s) visée(s)** (multi-select), situation actuelle (jamais certifié /
   renouvellement / transition), échéance souhaitée
3. *Vos coordonnées* — nom, fonction, email, téléphone + message libre **non plafonné**

**Anti-patterns to avoid, observed on the most advanced competitor**
([capture](../research/screenshots/07-formulaires/inter-gts__devis.png)):
5 separate name fields; French placeholder names on a Tunisian site; a `+1` phone example; a 180-character
cap on the message; and zero qualifying questions. Their `/devis-sur-mesure` page renders an **empty form
container** — test every form on a real device before launch, and again after every deploy.

## 6. Functional requirements (MoSCoW)

### Must
- Responsive mobile-first; usable on low-end Android over 3G/4G.
- CMS-editable: actualités, ressources, formations, sessions, références, témoignages, missions récentes,
  and the main page texts.
- Contact form + devis form, with server-side validation, honeypot/rate limit, transactional email delivery
  (Resend/Postmark/SES — **not** shared-host `mail()`), an autoresponder, and a stored copy so nothing is lost.
- **FAQ block on every `/normes/*` page** — only one competitor has FAQs anywhere, and it's the single
  most-cited format in AI answers.
- **Testimonials with a verifiable LinkedIn link** on the person quoted.
- Internal-linking rules of §4 enforced (no orphan pages; `Normes` dropdown lists all 10).
- Technical SEO: unique title/meta per page, canonical, sitemap.xml, robots.txt, OG/Twitter cards,
  JSON-LD (`Organization`, `LocalBusiness`, `Person` with `hasCredential`, `Service`, `Course`, `FAQPage`,
  `Article`, `BreadcrumbList`).
- Google Business Profile created and NAP identical across site / GBP / LinkedIn / directories.
- Legal: mentions légales, politique de confidentialité (loi tunisienne 2004-63 / INPDP; GDPR wording if EU
  clients), cookie consent gating analytics.
- Analytics with goal tracking on both forms + tel and WhatsApp clicks.
- HTTPS, backups, 404 page.
- Accessibility: WCAG 2.1 AA on contrast, focus, labels, alt text, keyboard nav.

### Should
- Formations catalogue with filters (domaine, durée, modalité).
- **Missions récentes** feed (low effort, proves activity, generates fresh content).
- Client logo wall with sector filter.
- Downloadable PDF: plaquette / catalogue de formations / programme de formation (gated or ungated 🔴).
- WhatsApp floating button (very high adoption in Tunisia for B2B first contact).
- Search within ressources/actualités/formations.
- Newsletter signup (Brevo/Mailchimp) — **only if someone will actually send it**.

### Could (phase 2)
- Arabic and/or English versions.
- Online session registration with seat counting.
- Prices displayed on formations.
- 90-second presentation video of Sami.
- Certificate/attestation verification page for trainees (Karray has one; good trust hack).
- Espace client (document downloads).
- Online appointment booking (Cal.com).

### Won't (v1) — with the reason
- Online payment (Tunisian PSP integration + bank file = weeks of admin for near-zero volume; B2B training is
  invoiced anyway).
- Espace client / LMS.
- A veille-réglementaire SaaS product.
- Blog comments (spam magnet, zero value B2B).
- Live chat requiring staffing (a 2–10 person firm can't answer it; WhatsApp instead).
- Custom illustrations / heavy animation (budget → content and photos instead).
- Hero carousel, animated counters, generic certification badges — see [08 §1.5](08-ui-ux-visual-identity.md).

## 7. Content model (CMS)

| Type | Key fields |
|---|---|
| `service` | titre, slug, résumé, corps, icône, ordre, SEO |
| `norme` | code, titre, slug, **flagship (bool)**, résumé, corps, secteurs[], démarche[], durée, coût indicatif, financements, formations liées[], ressources liées[], **faq[]**, SEO |
| `formation` | titre, slug, domaine, objectifs[], programme[], durée, modalités[] (inter/intra/sur-mesure), public, prérequis, prix?, formateur→, attestation, méthode d'évaluation, pdf, norme liée→, SEO |
| `session` | formation→, date début/fin, lieu, places, statut |
| `formateur` | nom, photo, bio, accréditations[], linkedin |
| `reference` | nom client, logo, secteur, norme(s), publiable oui/non, cas client? |
| `mission` | secteur, norme, durée, résultat, client→ (nullable si anonymisée), date |
| `temoignage` | citation, auteur, fonction, société, **url LinkedIn**, photo?, référence→ |
| `ressource` | titre, slug, type (guide/dossier), chapô, corps, normes liées[], date de MAJ, SEO |
| `article` | titre, slug, chapô, corps, date, catégorie, image, auteur, SEO |
| `settings` | coordonnées (NAP), horaires, réseaux, chiffres clés, accréditations |

## 8. Tech stack — recommendation

| Option | When it's right | Verdict |
|---|---|---|
| **Next.js (App Router) + Sanity/Payload CMS** | You maintain it; best perf & SEO; clean multilingual | ✅ **Recommended** if you're staying involved |
| **Astro + Decap/Sanity** | Mostly-static content site, simplest and fastest | ✅ Excellent alternative, lighter |
| **WordPress + custom theme** | Client demands full autonomy, wants any Tunisian agency to take over later, lowest budget | ⚠️ Acceptable — all 7 competitors run it; keep it lean, avoid a page-builder |

Content must be in the server-rendered HTML (SSR/SSG), not JS-injected — see [07 Part 3](07-seo-strategy.md).
Hosting: Vercel/Netlify (free tier is enough) or a Tunisian host if the client insists on local hosting.
Domain: `.tn` (credibility with local buyers, needs paperwork — **start in week 1**) **+** `.com` redirect.
Forms: server route → transactional email API + a stored copy.
Analytics: GA4, or Plausible/Umami if you'd rather skip the cookie banner complexity.

## 9. Non-functional requirements

- **Perf:** LCP < 2.5s on 4G mobile, INP < 200ms, CLS < 0.1, Lighthouse mobile ≥ 90. Images WebP/AVIF,
  lazy-loaded, explicit dimensions.
- **Availability:** 99.5%, uptime monitoring, daily backups with a tested restore.
- **Security:** HTTPS+HSTS, form rate limiting, dependency updates, no secrets in the repo.
- **Privacy:** consent before analytics; form data purpose-limited; a named data contact in the privacy policy.
- **Maintainability:** a non-technical user must be able to publish an article or a training in < 10 minutes,
  guided by a written 2-page manual.
- **Editorial quality:** French proofread by a native speaker before launch. Two of seven competitors ship
  visible typos in their UI; on a firm that sells rigour, that is a self-inflicted wound.

## 10. Success measurement

Baseline = 0 (no site). Review at M+1, M+3, M+6.
Track: sessions, source (organique / LinkedIn / direct), top landing pages, form submissions, devis quality
(the client tells you which leads were real), keyword positions on the 25 terms in [07 §2.2](07-seo-strategy.md),
GBP calls & directions.
**Monthly 30-minute routine** ([07 Part 3](07-seo-strategy.md)): rewrite the pages sitting at positions 8–25,
check indexing errors, publish the month's page, ask for one link.

## 11. Open questions (blockers)

1. 🔴 Primary conversion action: devis conseil vs inscription formation? *(decides the header CTA and homepage order)*
2. 🔴 Inter-entreprise sessions with a calendar — yes or no? *(decides the session/calendar feature)*
3. 🔴 Which client logos may be published?
4. 🔴 Validated public figures for the counters.
5. 🔴 Languages at launch, and who translates.
6. 🔴 Display training prices?
7. 🔴 Who publishes content after launch, at what frequency?
8. 🔴 Budget bracket and hard deadline.
9. 🔴 **Which financing schemes can be described factually** on `/ressources/financer-certification-iso-tunisie`?
   High commercial value, but do not publish unverified funding claims.
10. 🔴 **Which of the 4 flagship standards has real deal flow today?** Determines the build order in §12.

## 12. Build order

Not alphabetical, not "easy first". Ranking potential and deal value first.

| Wave | Pages | Why |
|---|---|---|
| **1** | Accueil · `/a-propos/sami-dougaz` · the 4 ⭐ normes · `/devis` · `/contact` | The differentiator + the only pages that can rank within months |
| **2** | The 6 remaining normes · 4 `/services/*` · `/references` | Completes the cluster and the credibility layer |
| **3** | `/formations` + fiches · `/ressources/transition-iso-9001-2026` | Second revenue line + the timing play (publish by M+1) |
| **4** | `/actualites` · `/ressources/financer-…` · legal pages | Nice-to-have and dependent on 🔴 answers |

A site can launch at the end of wave 3. Wave 4 can follow within weeks without holding up go-live.
