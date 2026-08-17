# SEO strategy — built into the build, not bolted on

Part 1 explains **how SEO actually works and how rankings actually improve** — read it once, it will make
every decision below obvious. Part 2 is the concrete plan for DMC. Part 3 is the implementation checklist
that goes straight into the dev tickets.

---

# PART 1 — How SEO actually gets upgraded

## 1.1 The three gates

Nothing ranks until it passes three gates, in order. Most "SEO problems" are actually gate 1 or 2 problems
that people try to fix with gate 3 tactics.

```
CRAWL  →  INDEX  →  RANK
  │        │         │
  │        │         └─ For a given query, where do you land vs everyone else?
  │        └─ Is the page stored in the index at all? (Google indexes maybe 60–80% of a small site)
  └─ Can the bot reach and fetch the page? (robots.txt, links, JS rendering, speed, server errors)
```

- **Crawl** — Googlebot finds URLs by following links and reading your `sitemap.xml`. An orphan page nobody
  links to may never be crawled. A page blocked in `robots.txt` never gets fetched. A site that renders only
  in client-side JS gets crawled slower and less reliably.
- **Index** — after fetching, Google decides whether the page is *worth storing*. Thin, duplicate, or
  near-identical pages get "Crawled – currently not indexed" in Search Console. This is why generating 40
  near-identical `[service] + [city]` pages backfires.
- **Rank** — only now do the famous factors matter.

**Practical consequence:** technical work isn't "an SEO nice-to-have", it's *permission to compete*. It buys
you nothing on its own, and its absence costs you everything.

## 1.2 What ranking actually is

For a query, Google builds a candidate set of pages that match, then orders them by a blend of signals.
Simplified to what you can act on:

**A. Relevance / intent match — the biggest lever, and the one most people get wrong.**
Google classifies the *intent* behind a query and only ranks page types that satisfy it:

| Query | Intent | What ranks |
|---|---|---|
| "c'est quoi ISO 45001" | Informational | Guides, definitions, articles |
| "formation ISO 45001 Tunis" | Commercial | Training catalogue pages with dates, durée, prix |
| "cabinet accompagnement certification ISO 45001 Tunisie" | Transactional | Service pages with a quote CTA |

Writing a beautiful blog article and expecting it to rank for a transactional query is the single most
common failure. **Match the page type to the intent** — one page, one query family, one intent.

**B. Authority — mostly links, plus brand signals.**
A link from another site is a vote. Quality beats quantity by orders of magnitude: one link from
AFNOR Tunisie, TUNAC, a chamber of commerce, or a national press article outweighs 200 directory listings.
Authority is why a brand-new domain cannot outrank a 1993 competitor in month one no matter how good the page is.

**C. Experience signals — speed, mobile, no intrusive interstitials, HTTPS.**
These are mostly *tie-breakers and thresholds*, not accelerators. Being fast doesn't make you rank #1; being
slow on mobile in a market where most traffic is mid-range Android does hold you back.

**D. Topical authority — the compounding one.**
Google evaluates whether your *site* is a credible source on a subject, not just whether one page matches.
Ten interlinked, genuinely useful pages about ISO management systems make each one rank better than any
would alone. **This is the mechanism that makes SEO compound**, and it's the whole reason the site is
architected in clusters (§2.3).

## 1.3 So how does SEO "get upgraded"?

Not by flipping a switch. Rankings improve through four compounding loops:

**Loop 1 — Coverage.** More indexed, genuinely distinct pages = more queries you're eligible for. A 12-page
site can rank for maybe 30 queries; a 40-page site with real depth, for several hundred.

**Loop 2 — Feedback.** Once a page ranks anywhere in the top ~20, Search Console tells you every query it
gets impressions for — including queries you never thought of. You then rewrite the page to serve the queries
it's *already almost ranking for*. **This is the highest-ROI SEO activity that exists, and it's free.**
It's also why month 4 onward is far more productive than month 1: before you have data, you're guessing.

**Loop 3 — Authority accumulation.** Each real link, mention, partnership, press citation and directory
listing lifts *every page on the domain* a little. This is slow and mostly non-technical: it's business
development that happens to produce links.

**Loop 4 — Freshness & engagement.** Regularly updated pages get recrawled more often. Pages people click and
stay on hold their positions. Pages nobody clicks decay.

**Realistic timeline for a brand-new domain with zero history:**

| Month | What to expect |
|---|---|
| 0–1 | Indexation. Brand queries ("dougaz multi conseils") rank. Nothing else. |
| 2–3 | Long-tail, low-competition pages appear on pages 2–5. First Search Console query data. |
| 4–6 | Flagship niche pages (ISO 22716, 13485, 21001) can reach page 1 — because competition is near zero there. |
| 6–12 | Competitive head terms ("certification ISO 9001 Tunisie") become reachable *if* links accumulated. |
| 12+ | Compounding. Topical authority makes new pages rank in weeks instead of months. |

Anyone promising page 1 on "certification ISO 9001 Tunisie" in 3 months is selling something. **Tell the
client this timeline before launch**, in writing — it's the difference between a happy client at month 4 and
an angry one.

## 1.4 What does *not* work (stop doing / never start)

- **Keyword stuffing & the `meta keywords` tag** — ignored since ~2009. Repeating "ISO 9001 Tunisie" 30 times hurts.
- **Buying links / mass directory blasts** — link schemes are a manual-action risk for near-zero gain.
- **Doorway pages** — 24 clones of the same page with the city swapped. Google explicitly targets these.
- **Blogging for volume** — 50 thin AI-spun posts will get you 50 unindexed URLs and a diluted site. Ten
  genuinely expert pages beat them completely, especially in a field where expertise is verifiable.
- **Chasing volume over intent** — 500 visitors reading "qu'est-ce que la qualité" are worth less than
  8 reading "accompagnement ISO 22716 Tunisie".
- **Obsessing over a Lighthouse score of 100** — get above the thresholds, then go write pages.

## 1.5 The 2026 addition: AI search visibility

A growing share of these queries never reach a blue link — they're answered by Google AI Overviews, ChatGPT,
Claude, Perplexity. What gets cited by those systems overlaps heavily with good SEO, plus a few specifics:

- **Direct, extractable answers.** A question as an `<h2>`, answered in the first 2–3 sentences beneath it.
- **FAQ blocks with real questions** — the single most-cited format.
- **Facts stated plainly**: durations, steps, costs, prerequisites, delays. Vague marketing prose is unciteable.
- **Structured data** (`FAQPage`, `Course`, `Organization`) makes content machine-parseable.
- **Entity clarity**: consistent name, address, phone everywhere so "Dougaz Multi Conseils" resolves to one entity.
- **Being quoted elsewhere** — mentions on other sites train models that DMC is an authority on these standards.

This costs nothing extra if you write pages the way §2.4 describes. Do it from day one.

---

# PART 2 — The DMC plan

## 2.1 Reality check on the market

Tunisian French-language B2B search volumes are **small** — tens to low hundreds of searches/month for the
best terms, single digits for the niche ones. That's not a problem, it's the opportunity: a single
certification project is worth thousands of dinars, so **5 well-targeted visitors/month can pay for the site**.
Optimise for intent, never for volume. And verify actual volumes with Google Keyword Planner (free with an
Ads account) before finalising — the numbers below are strategic priorities, not measured volumes.

## 2.2 Keyword map

**Tier 1 — Transactional money terms** (hard, 6–12 months, but they're the revenue)
`certification ISO 9001 Tunisie` · `accompagnement certification ISO Tunisie` · `cabinet conseil ISO Tunisie`
· `consultant qualité Tunisie` · `certification ISO 14001 Tunisie` · `certification ISO 45001 Tunisie` ·
`certification ISO 22000 Tunisie` · `audit à blanc ISO Tunisie`
→ Target: `/normes/*` pages + `/services/*` hubs.

**Tier 2 — The uncontested flagships** (easy, 3–6 months, high deal value) ⭐ **start here**
`ISO 22716 Tunisie` · `BPF cosmétiques Tunisie` · `certification ISO 13485 Tunisie` ·
`dispositif médical certification Tunisie` · `ISO 21001 organisme de formation` · `ISO 37001 Tunisie` ·
`certification anti-corruption Tunisie` · `ISO 50001 Tunisie` · `audit énergétique ISO 50001 Tunisie`
→ These are where a new domain can actually reach page 1 fast. **Build them first, not last.**

**Tier 3 — Training queries** (medium)
`formation ISO 9001 Tunisie` · `formation auditeur interne ISO 9001` · `formation HACCP Tunisie` ·
`formation ISO 45001 Tunis` · `formation responsable QHSE Tunisie` · `formation IRCA Tunisie`
→ Target: `/formations/[slug]` pages.

**Tier 4 — Informational / top-of-funnel** (easy, builds topical authority + AI citations)
`transition ISO 9001 2026` ⭐ · `différence ISO 9001 et ISO 14001` · `combien coûte une certification ISO en Tunisie`
· `comment financer sa certification ISO Tunisie` · `étapes certification ISO 9001` ·
`durée certification ISO 9001` · `audit interne vs audit à blanc` · `organismes certificateurs accrédités TUNAC`
→ Target: `/ressources/*` guides and FAQ blocks.

**Tier 5 — Brand & local**
`Dougaz Multi Conseils` · `Sami Dougaz consultant` · `cabinet ISO Tunis` · `consultant ISO Ezzouhour/Tunis`
→ Homepage, À propos, Google Business Profile.

## 2.3 Cluster architecture

Each pillar page links down to its cluster; every cluster page links back up and sideways. This is what
builds topical authority — it is not decoration, it is the strategy.

```
PILLAR: /services/conseil-accompagnement  ("accompagnement certification ISO Tunisie")
   ├── /normes/iso-9001 ─┐
   ├── /normes/iso-14001 │  each links to:
   ├── /normes/iso-45001 │  · its related /formations/*
   ├── /normes/iso-22000 ├─→ · related /ressources/* guides
   ├── /normes/iso-50001 │  · a /references case study in that sector
   ├── /normes/iso-22716 ⭐│  · the /devis CTA
   ├── /normes/iso-13485 ⭐│
   ├── /normes/iso-21001 ⭐│
   └── /normes/iso-37001 ⭐┘

PILLAR: /services/formation  ("formation ISO Tunisie")
   └── /formations/[slug] ×15–30

PILLAR: /services/audit      ("audit à blanc / audit interne ISO Tunisie")
PILLAR: /services/veille-normative
   └── /ressources/transition-iso-9001-2026 ⭐ (the timing play)
```

**Internal linking rules:**
- Every new page must be linked from at least 2 existing pages, in body copy, with descriptive anchor text
  (`accompagnement ISO 22716` — never "cliquez ici").
- Never orphan a page. If you can't find two natural links to it, the page probably shouldn't exist.
- Breadcrumbs everywhere, with `BreadcrumbList` schema.

## 2.4 Page template that ranks (apply to every `/normes/*` page)

```
URL      /normes/iso-22716
Title    Certification ISO 22716 en Tunisie — BPF cosmétiques | DMC     (≤60 chars)
Meta     Accompagnement à la certification ISO 22716 (BPF cosmétiques) en
         Tunisie : démarche, durée, coûts, financements. Cabinet accrédité
         depuis 2009.                                                    (≤155 chars)
H1       Certification ISO 22716 en Tunisie : accompagnement BPF cosmétiques

  ¶ intro (60–80 words) — answers the query immediately. No "Bienvenue sur notre site".
  H2  Qu'est-ce que la norme ISO 22716 ?              ← extractable definition, 2–3 sentences
  H2  Qui est concerné en Tunisie ?                    ← secteurs, export UE/US, MDR
  H2  Ce que la certification vous apporte             ← bénéfices concrets, pas d'adjectifs
  H2  Notre démarche en 5 étapes                       ← diagnostic → plan → mise en œuvre → audit à blanc → certification
      (each step: what happens, who's involved, how long)
  H2  Combien de temps ? Combien ça coûte ?            ← the two questions everyone has; be specific
  H2  Financements et programmes d'appui               ← GIZ CQE, PNQ… [TO CONFIRM]
  H2  Formations associées                             ← internal links
  H2  Questions fréquentes                             ← 5–8 real Q&A, FAQPage schema
  CTA  Demander un devis + tel + WhatsApp
  → Related: 3 other normes, 1 case study
```

Length 900–1 400 words. **One unique idea per page** — never reuse the same 300 words across normes pages
with the number swapped, that's the doorway pattern that gets pages de-indexed.

## 2.5 Local SEO — the fastest win available

1. **Google Business Profile**, claimed and fully filled: category *Cabinet de conseil* + *Centre de formation*,
   the exact address, hours, 10+ photos, services list, and **regular Google Posts**. For a Tunis cabinet this
   is the single highest-ROI hour of the whole project.
2. **NAP consistency** — Name, Address, Phone written *identically* everywhere: website footer, GBP, LinkedIn,
   tunisie-formation.com, tunisieformation.com, annuaires. Inconsistency splits your entity signal.
   → Note: the existing listings show two different address variants. Fix all of them at launch.
3. **Existing directory listings** are already live and currently point nowhere — update them with the new URL
   on launch day. Free links, immediate.
4. `LocalBusiness` + `Organization` JSON-LD with `sameAs` links to LinkedIn/Facebook.
5. **Reviews on GBP** — ask 5 satisfied clients in month 1. Nobody in this sector does this; it's a visible edge.

## 2.6 Link acquisition (realistic for Tunisia, in priority order)

| Source | Effort | Value | How |
|---|---|---|---|
| **Certification bodies** — AFNOR TN, SGS, Bureau Veritas, TUNAC-accredited orgs | Medium | ⭐⭐⭐ | They can't consult where they certify — ask for partner/consultant listing. Sami is AFNOR-accredited: use it |
| **Client websites** | Low | ⭐⭐⭐ | Ask certified clients for a "accompagné par DMC" mention/link on their qualité page. Do this at every project close, forever |
| **Professional bodies** — UTICA, chambres de commerce, fédérations sectorielles (agro, cosmétique, pharma), CONECT | Medium | ⭐⭐ | Membership often includes a directory listing |
| **Donor programmes** — GIZ CQE, UNIDO, PNUD, World Bank projects | Medium | ⭐⭐⭐ | Being an approved expert on such a programme = a strong institutional link + qualified leads |
| **Training directories** — tunisie-formation.com, tunisieformation.com, kelibia/annuaires | Low | ⭐ | Already listed, just update |
| **Tunisian business press** — Managers.tn, Leaders, WMC, Africanmanager, L'Économiste Maghrébin | Medium | ⭐⭐ | Offer expert commentary on the ISO 9001:2026 transition. Journalists need sources; Sami is one |
| **LinkedIn** | Low | ⭐ | No direct SEO juice, but it drives the discovery and brand searches that *do* help |
| **Webinars / interventions** with sector federations | High | ⭐⭐ | Event pages link back |
| Paid links, PBNs, mass guest posts | — | ❌ | Don't |

**Rule of thumb:** aim for **1–2 genuine links per month**. Twenty real links in year one puts DMC ahead of
most competitors here.

## 2.7 Content calendar — first 6 months

| Month | Publish | Why |
|---|---|---|
| Launch | All 10 `/normes/*`, 4 `/services/*`, formations, références, à propos | The foundation must ship complete |
| M+1 | **Guide: Transition ISO 9001:2026 — ce qui change pour les entreprises tunisiennes** | Timing play, §Opening 5. Do not delay this |
| M+1 | GBP live + 5 reviews + all directories updated | Fastest visibility |
| M+2 | **Comment financer sa certification ISO en Tunisie** (verified schemes only) | Highest commercial intent of any informational page |
| M+3 | Case study #1 (full: contexte → problématique → démarche → résultat, named if possible) | Converts + differentiates + linkable |
| M+3 | **ISO 22716 : le guide complet pour les cosmétiques tunisiens** (deep, beyond the norme page) | Own the uncontested niche |
| M+4 | **Search Console review** → rewrite the 5 pages sitting in positions 8–25 | The highest-ROI hour of the quarter (Loop 2) |
| M+4 | ISO 13485 & dispositifs médicaux en Tunisie : exigences MDR | Second uncontested niche |
| M+5 | Case study #2 + 3 testimonials added | Compounds conversion |
| M+6 | **Quarterly report**: positions, traffic, leads → decide phase 2 | Proves the investment |

Two solid pages a month, forever, beats twenty in one burst and then silence.

---

# PART 3 — Technical implementation checklist (dev tickets)

## Foundations
- [ ] Server-rendered or static HTML (SSR/SSG) — content present in the initial HTML, not JS-injected
- [ ] One canonical domain: pick `https://www.` or apex, 301 everything else (including `http://` and `.com` → `.tn`)
- [ ] Clean French URLs, lowercase, hyphens, no IDs, no dates, stable forever
- [ ] `sitemap.xml` auto-generated from the CMS + `robots.txt` referencing it
- [ ] Staging environment `noindex` + password — **and a launch checklist item to remove it** (the classic disaster)
- [ ] Custom 404 with links back into the clusters
- [ ] Breadcrumbs on every page below the root

## Per-page
- [ ] Unique `<title>` (≤60 ch) and `<meta description>` (≤155 ch), CMS-editable per page, never auto-duplicated
- [ ] Exactly one `<h1>`; logical `h2`/`h3` hierarchy
- [ ] `<html lang="fr">`; `hreflang` + `x-default` ready for when AR/EN ship
- [ ] Self-referencing canonical
- [ ] OG + Twitter card with a per-page image (test the preview on LinkedIn and WhatsApp — that's how these links get shared)
- [ ] Descriptive `alt` on every meaningful image
- [ ] Descriptive internal anchor text, never "en savoir plus" alone

## Structured data (JSON-LD)
- [ ] `Organization` + `LocalBusiness` (sitewide) with NAP, `sameAs`, `founder`, opening hours, geo
- [ ] `Person` for Sami Dougaz with `hasCredential` (IRCA/CQI, AFNOR) — feeds the expertise signal
- [ ] `Service` on `/services/*` and `/normes/*`
- [ ] `Course` (+ `CourseInstance` when sessions exist) on every `/formations/*`
- [ ] `FAQPage` on every page with an FAQ block
- [ ] `BreadcrumbList` sitewide
- [ ] `Article` on `/actualites/*` and `/ressources/*`
- [ ] Validate everything in Google's Rich Results Test before launch

## Performance (thresholds, not trophies)
- [ ] LCP < 2.5 s on throttled 4G · INP < 200 ms · CLS < 0.1
- [ ] AVIF/WebP, correct dimensions, `loading="lazy"` below the fold, explicit width/height (prevents CLS)
- [ ] Self-hosted fonts, `font-display: swap`, max 2 families / 4 weights
- [ ] No render-blocking third-party scripts; analytics deferred
- [ ] Lighthouse mobile ≥ 90 perf, ≥ 95 a11y, 100 SEO — verified on a mid-range Android, not just desktop

## Tracking & tools (set up before launch, not after)
- [ ] Google Search Console — verify, submit sitemap, **check "Pages" weekly for indexing errors**
- [ ] GA4 (or Plausible/Umami — no cookie banner needed, and fine for a site this size)
- [ ] Goals: `devis` submit, `contact` submit, formation enquiry, tel click, WhatsApp click, PDF download
- [ ] Google Business Profile + Bing Webmaster Tools
- [ ] Position tracking on the 25 keywords in §2.2 (free tier of any rank tracker, or manual monthly check)

## Monthly routine (30 minutes — this *is* the "upgrading")
1. Search Console → Performance → filter positions **8–25**. Those pages are one improvement away from real
   traffic. Rewrite/expand them to serve the queries they already get impressions for.
2. Check **Pages → Not indexed** for new problems.
3. Check Core Web Vitals didn't regress after content additions.
4. Publish the month's planned page.
5. Ask for one link (client, partner, directory, press).
6. Post the new content on LinkedIn from both the company page and Sami's profile.