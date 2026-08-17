# Roadmap — DMC website

Assumes one developer (you) working part-time, client is a 2–10 person cabinet with no in-house marketing.
**8 weeks realistic**, 6 if content is ready on day one. Each phase ends with a **gate**: don't start the next
phase until the gate is signed off, or you'll rework everything.

Legend: **[YOU]** your work · **[CLIENT]** client's work · **[BOTH]** joint session

---

## Phase 0 — Cadrage / Discovery · Week 1

| # | Task | Owner |
|---|---|---|
| 0.1 | Send questionnaire (`02-discovery.md` Part B) 48h ahead | [YOU] |
| 0.2 | 90-min kickoff workshop + inspiration teardown | [BOTH] |
| 0.3 | Content inventory: what exists (logo vectoriel, plaquette, photos, catalogue, références) | [BOTH] |
| 0.4 | Write the positioning statement + primary conversion action, 1 page, get it signed | [YOU] |
| 0.5 | Quote / contract: scope, 2 revision rounds, payment schedule, maintenance option | [YOU] |
| 0.6 | Collect accesses: domain, hosting, Google/Meta/LinkedIn accounts | [CLIENT] |

**Gate 0 ✅** — signed scope + written positioning + named content owner with a delivery date.
*If the client won't commit a content deadline here, the project has no deadline.*

---

## Phase 1 — Contenu & architecture · Weeks 1–3 (runs in parallel with Phase 2)

This is the critical path. Start it immediately; design and code can wait, content can't.

| # | Task | Owner |
|---|---|---|
| 1.1 | Final sitemap + URL structure (see PRD §4) | [YOU] |
| 1.2 | Keyword research FR/Tunisie: "certification ISO 9001 Tunisie", "formation HSE Tunis", "accompagnement ISO 45001"… | [YOU] |
| 1.3 | Page-by-page content brief (per page: goal, sections, word count, CTA, keyword) | [YOU] |
| 1.4 | **Write/collect texts** — home, à propos, 8–12 service pages, formations | [CLIENT] + [YOU] editing |
| 1.5 | **Client references list + logo authorizations** (written OK per client) | [CLIENT] |
| 1.6 | 3–5 testimonials collected (name, role, company) | [CLIENT] |
| 1.7 | Photos: Sami, équipe, sessions de formation. If none usable → book a 2h photo shoot **or** pick a licensed stock set | [BOTH] |
| 1.8 | Validated figures for the counters (clients, certifications, personnes formées) | [CLIENT] |
| 1.9 | Legal pages: mentions légales, politique de confidentialité (loi 2004-63 INPDP + GDPR if EU clients) | [YOU] |

**Gate 1 ✅** — ≥80% of texts and all logos/photos delivered. Below that, freeze and renegotiate the timeline
in writing. Do not "start building and fill in later" — you'll build the wrong layouts.

---

## Phase 2 — Design · Weeks 2–4

| # | Task | Owner |
|---|---|---|
| 2.1 | Moodboard / 2 art directions (1 page each, based on teardown verdicts) → pick one | [BOTH] |
| 2.2 | Logo: cleanup or redesign if no vector file exists (scope separately if needed) | [YOU] |
| 2.3 | Design system: colors (+ contrast check AA), typo scale, spacing, buttons, cards, forms | [YOU] |
| 2.4 | Homepage mockup, desktop + mobile | [YOU] |
| 2.5 | Template mockups: service page, formation page, listing, article, contact | [YOU] |
| 2.6 | Review round 1 → corrections → review round 2 → **validation** | [BOTH] |

**Gate 2 ✅** — homepage + all templates validated in writing. Design changes after this = paid change request.

**Design guardrails (from the teardown):** no hero carousel; one clear CTA above the fold; ISO logo strip
high on the page; mobile-first (most Tunisian traffic is mobile); avoid the dated-WordPress-theme look both
inspiration sites have — that's your chance to visibly outclass them.

---

## Phase 3 — Développement · Weeks 4–6

| # | Task | Owner |
|---|---|---|
| 3.1 | Project setup, repo, CI, staging URL protected by password | [YOU] |
| 3.2 | Design system → components | [YOU] |
| 3.3 | CMS/content model: services, formations, sessions, articles, références, témoignages | [YOU] |
| 3.4 | Page templates + routing + FR (+ AR/EN structure if confirmed) | [YOU] |
| 3.5 | Forms: contact + demande de devis + inscription formation (anti-spam, email delivery via a real SMTP/API — not PHP mail) | [YOU] |
| 3.6 | SEO technical: meta, OG images, sitemap.xml, robots.txt, JSON-LD (`Organization`, `LocalBusiness`, `Course`, `BreadcrumbList`) | [YOU] |
| 3.7 | Analytics + consent banner | [YOU] |
| 3.8 | Content integration | [YOU] |
| 3.9 | Weekly staging demo to keep the client engaged and catch drift early | [BOTH] |

**Gate 3 ✅** — full site on staging, all content in, forms delivering email to a real inbox.

---

## Phase 4 — Recette / QA · Week 7

| # | Task |
|---|---|
| 4.1 | Cross-browser + real devices (low-end Android matters here, not just an iPhone) |
| 4.2 | Lighthouse: perf ≥90 mobile, a11y ≥95, SEO 100. Images in WebP/AVIF, lazy-loaded |
| 4.3 | Accessibility pass: contrast, focus states, alt text, keyboard nav, form labels |
| 4.4 | Test **every** form → confirm receipt in the client's inbox, check spam folder, test autoresponder |
| 4.5 | 404 page, broken links, redirects, favicon, OG previews (test on LinkedIn + WhatsApp) |
| 4.6 | Proofread FR — typos on a consulting site destroy credibility faster than a slow load |
| 4.7 | Client UAT: give them a checklist, not a "tell me what you think" |
| 4.8 | Legal: mentions légales, cookie consent, privacy policy live |

**Gate 4 ✅** — client signs the recette PV (procès-verbal de recette). Bugs list closed.

---

## Phase 5 — Mise en ligne · Week 7–8

| # | Task |
|---|---|
| 5.1 | Domain + DNS + SSL. `.tn` needs an administrative file (extrait RNE / patente) — **start this in Phase 0**, it takes days |
| 5.2 | Pro email setup (contact@dougaz-conseils.tn) + SPF/DKIM/DMARC so forms don't land in spam |
| 5.3 | Production deploy, staging noindex removed, robots/sitemap verified |
| 5.4 | Google Search Console + Bing, submit sitemap |
| 5.5 | **Google Business Profile** created/claimed — highest-ROI local SEO action for a Tunis cabinet |
| 5.6 | Backups + uptime monitoring |
| 5.7 | Handover: 1h training session + a short written guide (how to add a formation, an article, a reference) |
| 5.8 | Announce: LinkedIn post from the company + Sami's personal profile, email signature, plaquette update |

**Gate 5 ✅** — live, indexed, client trained, backups running.

---

## Phase 6 — Après lancement · Ongoing

- **Week +2:** review analytics, fix what's obviously not working, check form submissions actually arrive.
- **Month +1:** first content batch (2 articles on veille normative — e.g. transition ISO 9001:2026, which is
  a genuinely searched topic right now and plays directly to their expertise).
- **Month +3:** review KPIs vs the target set in Q4 of the questionnaire. Decide on Phase 2 features from
  `05-scope-checklist.md` (AR/EN version, online registration, newsletter).
- **Retainer to propose:** hosting + updates + backups + security, ~2h/month of content edits, quarterly SEO report.

---

## Critical path & risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Client doesn't deliver texts | **High** | Gate 1, written deadline, price a copywriter option in the quote |
| No usable photos / logo in vector | High | Budget a photo shoot + logo cleanup at quoting time, not mid-project |
| Client can't authorize client logos | Medium | Fallback: anonymized sectors ("un groupe agroalimentaire, 400 salariés") + counters |
| Scope creep (online payment, espace client) | Medium | Signed checklist, change-request pricing |
| `.tn` domain paperwork delays | Medium | Start Phase 0; register a `.com` in parallel as a safety net |
| Endless design revisions | Medium | 2 rounds in the contract, Gate 2 sign-off |
| Client can't maintain the site | High | Simple CMS + written guide + retainer offer |

## Timeline at a glance

```
Week      1     2     3     4     5     6     7     8
Discovery ███
Contenu   ███████████████                                 ← critical path
Design          █████████████
Dev                   ███████████████████
QA                                      ███████
Launch                                        ███████
```
