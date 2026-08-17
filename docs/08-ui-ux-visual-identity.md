# UI/UX & visual identity guide — DMC

A working guide, not a mood board. Part 1 is the thinking (what makes a B2B trust site work). Part 2 is the
visual identity with actual values you can paste into code. Part 3 is components. Part 4 is the process to
follow, week by week.

---

# PART 1 — Design thinking for this specific site

## 1.1 What this site is

It is **not** a portfolio, an agency site, or a product landing page. It is a **credibility instrument for a
2–10 person expert firm**. A Responsable Qualité lands on it, spends 90 seconds, and decides one thing:
*is this cabinet serious enough to hand a certification project to?*

Every design decision answers that question. Beauty that doesn't build confidence is wasted budget.

## 1.2 What actually creates trust (in priority order)

1. **Specificity.** "Accompagnement à la certification ISO 22716 (BPF cosmétiques) — 6 à 9 mois, 4 étapes"
   beats "Des solutions sur mesure pour votre entreprise." Vague = small. Specific = expert.
2. **Named humans.** A real photo of Sami with his accreditations beats any icon set. Faceless firms feel
   like brokers.
3. **Verifiable proof.** Client logos, named testimonials linked to LinkedIn, certification numbers,
   accreditation badges, a founding year. Numbers you'd defend in a meeting.
4. **Legibility.** Big-enough type, real line-height, generous whitespace. A site that's easy to read reads as
   competent.
5. **Speed and mobile.** A slow site in a market on mid-range Android reads as amateur before a word is read.
6. **Zero errors.** One French typo on a *quality management* consultancy's homepage is a self-inflicted wound.
   Have a native FR speaker proofread. Non-negotiable for this client specifically.

## 1.3 The five rules for this project

**Rule 1 — Content first, decoration last.**
Design around the real texts. If a section only looks good with lorem ipsum, cut it.

**Rule 2 — One primary action per page.**
Every page ends the same way: *Demander un devis*. Secondary actions (téléphone, WhatsApp, catalogue PDF)
are visually quieter. Two equally-weighted CTAs = zero CTAs.

**Rule 3 — Deep pages are landing pages.**
Most visitors arrive on `/normes/iso-22716` from Google, never seeing the homepage. Every deep page must
independently explain who DMC is, prove it, and convert. No page relies on the homepage having been read.

**Rule 4 — Mobile-first, literally.**
Design the 375px view first, then expand. Tunisian B2B traffic is majority mobile. Tap-to-call and WhatsApp
must be one thumb-reach away at all times.

**Rule 5 — Scan-ability over prose.**
An RQ scans. Short paragraphs (≤4 lines), meaningful subheads, bulleted steps, numbers pulled out visually,
a summary box at the top of long pages.

## 1.4 The visual opportunity

Look at the field: **Première (teal/blue), Alliance (navy), SAC (blue/white), Karray (blue/white),
IGTS (blue/dark), Prévention Plus (blue).** Every single competitor is blue-on-white corporate WordPress,
most on aging themes with carousel heroes and placeholder counters showing "00".

Two conclusions:
- **The bar for looking modern is low.** Clean typography, real spacing, no carousel, and fast loading will
  visibly outclass all of them.
- **Don't do generic blue.** It is free differentiation to be the one credible-looking site that isn't blue.

## 1.5 Anti-patterns — what makes a Tunisian SME site look dated

| ❌ Don't | ✅ Do instead |
|---|---|
| Hero carousel with 3 slides | One fixed hero, one promise, one CTA |
| Stock photo of a handshake / suited people pointing at a laptop | Real photos of Sami, real training sessions, real client sites |
| Counters that animate from 0 and show "00" when JS fails | Static, server-rendered numbers |
| Cards with a coloured circle icon + 2 words + "Lire la suite" | Cards with a real sentence of value and a specific link |
| Gradient overlays on everything | Flat colour blocks, one accent, restraint |
| 6 fonts, 4 blues, 12 shadow styles | 2 fonts, 1 accent, 2 shadows, 1 radius |
| Full-width text lines at 1600px | 65–75 characters max per line |
| Text over busy photos | Solid overlay or, better, text beside the photo |
| Everything centred | Left-aligned body text (French reads left) |
| "Bienvenue sur notre site !" | The value proposition, first words on the page |
| A duplicate nav bar (Alliance's actual bug) | One nav, six items max |

---

# PART 2 — Visual identity

## 2.1 Brand attributes (translate these into every choice)

**Rigueur · Expertise reconnue · Proximité · Clarté.**
Not: playful, disruptive, "innovative", startup. The brand is a 16-year-old technical authority.

## 2.2 Logo — **fourni par le client, verrouillé**

Monogramme circulaire « D » + wordmark **« Dmc. »**, vert plat. Fichiers dans [../brand/](../brand/).

**Deux variantes ont été proposées. Retenue : la version à plat (V1).** Motifs, dans l'ordre :

| Critère | V1 — vert plat `#00BF63` | V2 — dégradé `#079BAD → #00BF63` |
|---|---|---|
| Reproduction monochrome (attestations, tampons, rapports d'audit, PPT client) | ✅ 1 encre | ❌ un dégradé ne se reproduit pas en 1 encre |
| Favicon 32 px / avatar WhatsApp | ✅ net | ⚠️ le dégradé devient boueux à cette taille |
| Cohérence avec §1.5 (« flat colour blocks, one accent ») | ✅ | ❌ le dégradé est listé en anti-pattern |
| Registre | Institutionnel, sobre | Plus « tech / télécom » — le teal ouvre une 2ᵉ famille de marque |

**Le teal de la V2 n'est pas perdu :** `#079BAD` est conservé comme **couleur secondaire de support**
(schémas, illustrations sectorielles, data-viz), jamais dans le logo. Cela donne une troisième note à la
palette sans fragiliser la marque. La V2 est archivée dans `brand/source/`.

### Contrainte technique à connaître
La contreforme du « D » est **blanche opaque**, pas transparente. Posé tel quel sur le navy du header ou du
footer, le logo laisse apparaître un « D » blanc et une barre blanche. Deux fichiers existent donc :

| Fichier | Usage |
|---|---|
| `logo-dmc.png` | Fonds **blancs ou très clairs** uniquement |
| `logo-dmc-knockout.png` | Contreforme rendue transparente — **tous fonds** |
| `logo-dmc-blanc.png` | Aplat blanc — header/footer navy, documents sombres |
| `logo-dmc-ink.png` | Aplat `#0B2239` — monochrome, impression, fax, gravure |
| `mark-dmc-512.png` · `favicon-180/32/16.png` | **Monogramme seul** — « Dmc. » est illisible sous 64 px |

### Reste à produire
- [ ] **Version vectorielle (SVG)** — le source est un PNG 4000 px. Suffisant pour le web, juste à la limite
      pour une attestation A4 à 300 dpi, insuffisant pour toute impression au-delà. À faire redessiner.
- [ ] **Lockup avec la raison sociale complète** : « Dmc. » ne dit pas *Dougaz Multi Conseils*. Pour un
      cabinet que personne ne connaît encore, le nom complet doit figurer à côté du monogramme
      (subline en majuscules espacées, ~40 % de la hauteur du wordmark). Indispensable dans le header,
      la signature email et le footer.
- [ ] Zone de protection = hauteur du « D » sur les 4 côtés. Largeur minimale 140 px dans le header.

> Note : le fichier source fait 4000 × 4000 px pour un visuel de 2786 × 1148 — environ 90 % de vide.
> Toutes les déclinaisons de `brand/` sont détourées ; ne jamais réutiliser le fichier d'origine tel quel.

## 2.3 Colour — **verrouillée sur le logo (Direction A confirmée)**

Le logo fourni impose le vert. C'est une bonne nouvelle : il valide la Direction A « Conformité »
(vert = *validé / conforme*) et différencie DMC des six concurrents en bleu.

### ⚠️ Le point critique : le vert de marque ne passe pas en contraste sur blanc

`#00BF63` mesure **2,43:1 sur blanc** — sous le minimum WCAG de 4,5:1 (texte) *et* de 3:1 (grand texte / UI).

> **Le vert du logo ne peut donc jamais servir de couleur de texte, de lien ou de fond de bouton sur blanc.**
> C'est l'erreur qui serait passée inaperçue jusqu'à l'audit d'accessibilité. Le système utilise des
> déclinaisons plus sombres de la **même teinte** (H = 151°) pour tout ce qui est cliquable.

En revanche, sur le navy `#0B2239`, `#00BF63` atteint **≈ 6,6:1** : sur le header et le footer sombres, le
vert de marque *est* utilisable en texte et en icônes. C'est là qu'il doit vivre.

```css
/* — Identité — */
--brand-500: #00BF63;  /* LOGO, graphismes, accents sur fond sombre.
                          2,43:1 sur blanc → JAMAIS de texte ni de bouton sur blanc.
                          6,6:1 sur --ink-900 → OK en texte sur fond navy. */
--brand-600: #00A455;  /* 3,3:1 — bordures, icônes, grand texte uniquement */
--brand-700: #008544;  /* 4,7:1 ✓AA — liens et fonds de bouton (texte blanc) */
--brand-800: #00753D;  /* 5,8:1 ✓AA — hover, focus, états actifs */
--brand-900: #00532B;  /* texte vert sur fond très clair */
--brand-50:  #ECFBF3;  /* fonds de section, encadrés */

/* — Ancrage institutionnel — */
--ink-900: #0B2239;  /* titres, nav, footer      ~16:1 sur blanc */
--ink-700: #16374F;  /* surfaces sombres secondaires */
--ink-500: #475569;  /* texte courant sur blanc  ~7,5:1 */
--ink-300: #94A3B8;  /* légendes, texte atténué  grand texte uniquement */

/* — Secondaire, issue de la variante V2 du logo — */
--teal-600: #079BAD;  /* schémas, illustrations sectorielles, data-viz. JAMAIS dans le logo,
                         jamais en texte sur blanc (~3,0:1) */

/* — Surfaces — */
--surface:   #FFFFFF;
--surface-2: #F6F8FA;
--border:    #E2E8F0;

/* — États — */
--warning: #B45309;   --success: #00753D;   --error: #B91C1C;
```

**Règle mémorisable :** *le vert clair montre, le vert foncé agit.*
`--brand-500` pour l'identité et le décor, `--brand-700/800` pour tout ce qui se clique.

**Usage discipline:**
- 60% neutral (white / off-white) · 30% ink · **10% accent, maximum**.
- The accent belongs to **actions and proof only**: primary buttons, links, key figures, active states.
  The moment the accent decorates a section header just for looks, it stops signalling "click me".
- Never put accent text on accent background. Never coloured text on photos.
- Check every pair for WCAG AA (4.5:1 body, 3:1 large text and UI borders).

## 2.4 Typography

Two families maximum. Self-host both (performance + no third-party request).

### ⭐ Pairing A — Authority (recommended for Direction A/B)
- **Headings:** *Source Serif 4* — a serif signals institution, expertise and age. Zero competitors use one.
- **Body & UI:** *Inter* — excellent French diacritics, superb at small sizes, huge weight range.

### Pairing B — Clarity (if the client rejects serifs)
- **Headings:** *Inter Tight* or *Geist* (600/700) · **Body:** *Inter* (400/500).
- Safe, clean, still far ahead of the competition. Distinguish levels by size and weight, not colour.

### Arabic (phase 2, plan for it now)
*IBM Plex Sans Arabic* or *Noto Sans Arabic* — both pair well with Inter and cover RTL properly.
Reserve the RTL work as its own ticket; it is not a CSS afterthought.

### Scale (1.25 ratio, base 17px — French text is ~15% longer than English, don't go below 16px)

| Token | Desktop | Mobile | Use |
|---|---|---|---|
| `display` | 56px / 1.1 | 34px | Hero H1 only |
| `h1` | 42px / 1.15 | 30px | Page titles |
| `h2` | 32px / 1.2 | 25px | Section titles |
| `h3` | 24px / 1.3 | 21px | Sub-sections |
| `body-lg` | 19px / 1.6 | 18px | Intro paragraphs, chapô |
| `body` | 17px / 1.65 | 17px | Everything else |
| `small` | 15px / 1.5 | 15px | Captions, legal, meta |

**Typographic rules:**
- Measure: **65–75 characters** per line. Cap text containers at ~68ch, never full-width.
- Headings: weight 600–700, tighter tracking (-0.01em) at large sizes.
- Body: weight 400, colour `--ink-500` (not pure black — pure black on white is harsh).
- **French typography** (this is where craft shows, and where every competitor fails):
  espace fine insécable before `: ; ! ?` and inside `« »`; accented capitals (`É`, `À`); `œ`;
  non-breaking space in `100 %` and `ISO 9001`. Set `lang="fr"` so the browser hyphenates correctly.

## 2.5 Layout & spacing

```
Spacing scale (8pt):  4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128
Container:            max-width 1200px, gutters 20px mobile / 32px+ desktop
Text column:          max-width 720px (≈68ch)
Grid:                 12 cols desktop · 8 tablet · 4 mobile, 24px gap
Section rhythm:       96–128px vertical padding desktop · 56–72px mobile
Radius:               8px (cards, inputs) · 6px (buttons) · full (badges). ONE system, no mixing
Shadows:              exactly two — sm 0 1px 2px rgba(11,34,57,.06)
                                    md 0 4px 16px rgba(11,34,57,.08)
Breakpoints:          375 · 640 · 768 · 1024 · 1280
```

Whitespace is the cheapest way to look expensive. When a section feels cramped, the fix is almost always
more vertical padding, not smaller type.

## 2.6 Imagery

**Hierarchy of what to use, best first:**
1. **Real photos of Sami** — portrait for the homepage, a working/teaching shot for À propos.
2. **Real training sessions and client site visits** (with permission, faces blurred if needed).
3. **The office / the team**, even if small — small and real beats big and fake.
4. **Documents and artefacts**: certificates, accreditation badges, a manual on a desk, an audit checklist.
5. **Abstract industrial/sector photography** (agro-alimentaire, cosmétique, dispositifs médicaux) — last resort.
6. ❌ Never: handshakes, generic smiling office crowds, meeting-room stock, anything with visible watermarks.

**If there are no usable photos** (likely): budget a **half-day photo shoot** — 1 portrait of Sami on a plain
background, 1 environmental portrait, 3–4 session shots, 2 office shots. It is the highest-impact spend on the
whole project and costs less than a week of dev.

Treatment: consistent — same warmth, slight desaturation, a subtle ink duotone on secondary images so mixed
sources look like one set. Client logos: grayscale at rest, colour on hover, uniform optical sizing (normalise
by visual weight, not bounding box).

## 2.7 Iconography

One family only — **Lucide** or **Phosphor**, 1.5–2px stroke, 24px default. Line icons, never filled/coloured
"3D" icons. Icons support text, never replace it. No icon in a coloured circle — that's the 2016 WordPress look.

## 2.8 Motion

Restraint is the brand. Fade-up on scroll (16px, 300ms, `ease-out`), 150ms colour transitions on hover/focus,
that's it. No parallax, no counters spinning from zero, no auto-playing carousels.
Respect `prefers-reduced-motion: reduce` — disable all of it.

---

# PART 3 — Components

## 3.1 Buttons
| Variant | Style | Use |
|---|---|---|
| Primary | accent bg, white text, 6px radius, 14px/24px padding, 600 | *Demander un devis* — one per view |
| Secondary | transparent, 1px ink border, ink text | *Voir les formations*, *Télécharger le catalogue* |
| Tertiary | text + arrow, accent colour, underline on hover | In-content links |
| Icon-only | 44×44px minimum | Tel / WhatsApp on mobile |

States: hover (darken 8%), focus (**2px visible outline, offset 2px — never remove it**), active, disabled,
loading (form submits). Minimum touch target 44×44px. Label with the verb + object: *Demander un devis*,
not *Envoyer*.

## 3.2 Cards (norme, formation, article, référence)
Consistent internal structure: eyebrow (category) → title → 1–2 line description → meta (durée / modalité /
date) → link. Whole card clickable, with a real `<a>` on the title for accessibility and SEO.
Hover: border colour + `shadow-md`, 150ms. No zoom-on-hover images.

## 3.3 Navigation
- Header: logo left · 6 nav items · **Demander un devis** button right · tel + WhatsApp icons.
- Sticky on scroll, condensed height, subtle bottom border once scrolled.
- **Dropdowns:** `Normes` gets a two-column panel listing all 10 standards — it doubles as internal linking.
- Mobile: full-screen drawer, large tap targets, the CTA pinned at the bottom of the panel.
- Footer: full NAP (identical to GBP — see SEO §2.5), the 4 service pillars, the 10 normes (link equity),
  social, legal, and the accreditation badges.

## 3.4 Forms — where leads are won or lost
- **Contact:** 5 fields max. Every extra field costs conversions.
- **Devis:** longer is fine — someone requesting a quote is motivated, and qualification saves sales time.
  Group it: *Votre entreprise* → *Votre besoin* (norme visée, situation actuelle, échéance) → *Vos coordonnées*.
- Labels **above** fields, always visible (never placeholder-only — it disappears on focus and fails a11y).
- Inline validation on blur, not on every keystroke. Errors in text next to the field, never colour alone.
- Explicit consent checkbox + a line on data use, linked to the privacy policy.
- A real success state: a confirmation page (trackable as a conversion) plus an autoresponder email with
  expected response time.
- `type="tel"`, `type="email"`, `autocomplete` attributes — mobile keyboards matter.

## 3.5 Proof components (design these carefully — they carry the site)
- **Logo wall:** uniform grid, grayscale, 4–6 per row desktop / 2–3 mobile, optical sizing normalised.
- **Counters:** static, large numerals in the heading font, label beneath. No animation, no "00" ever.
- **Testimonial:** quote (max 40 words) · photo · name · role · company · **LinkedIn link** (the Karray trick).
- **Accreditation badges:** a dedicated strip — IRCA/CQI, AFAQ AFNOR, plus the ISO standard marks.
- **Case study card:** sector · norme · duration · one-line result ("certifié en 8 mois").

## 3.6 Accessibility (WCAG 2.1 AA — non-negotiable, and it's also SEO)
Contrast 4.5:1 body / 3:1 large & UI · every interactive element keyboard-reachable with a visible focus ring ·
semantic HTML (`nav`, `main`, `article`, real heading order) · alt text on meaningful images, `alt=""` on
decorative ones · form labels linked via `for`/`id` · skip-to-content link · no information conveyed by colour
alone · `prefers-reduced-motion` honoured · test one full page with keyboard only and one with a screen reader.

---

# PART 4 — Process

## Week 1 — Inputs
Run the teardown ([02-discovery.md](02-discovery.md) Part C) and collect: logo files, existing brochures,
photos, colours they're attached to, sites they like and hate. Write down anything they say they *hate* —
that's more actionable than what they like.

## Week 2 — Direction
Produce **two** directions, one A4 board each (never three — it becomes a vote):
palette + type + one hero mockup + 3 sample components. Direction A "Conformité" vs Direction B "Rigueur".
Present them with a rationale tied to the positioning, not to taste. **Get one picked, in writing.**

## Week 2–3 — Design tokens
Before drawing screens, lock: colours, type scale, spacing scale, radii, shadows, icon set, breakpoints.
Build them as CSS custom properties / Tailwind config **from the start** — this is what keeps 25 pages
consistent and makes a later restyle cheap.

## Week 3–4 — Screens
In this order:
1. **`/normes/[slug]`** — the most-visited page type. Design it *first*; it disciplines everything else.
2. Homepage (desktop + 375px).
3. `/formations/[slug]` + catalogue.
4. `/references`, `/a-propos`, `/contact`, `/devis`.
5. States: empty, error, loading, 404.

Design with **real French copy** at real length. Everything looks good with a 4-word heading; French headings
run long.

## Week 4 — Validation
Two rounds, then it's a change request. Present on a shared staging link or Figma prototype, on a phone
as well as a laptop. Ask specific questions ("does this page make you want to call?"), not "what do you think?".

## Deliverables checklist
- [ ] Logo pack: SVG, PNG @1/2/3x, mono, inverted, favicon set (16/32/180/512), social avatar
- [ ] `design-tokens.css` (or `tailwind.config`) — the single source of truth
- [ ] Component library: buttons, cards, forms, nav, footer, proof blocks — all states
- [ ] Page designs: 8 templates, desktop + mobile
- [ ] Image set: optimised, cropped, alt text written
- [ ] A 2-page brand sheet for the client (colours, fonts, logo do's & don'ts) so their PowerPoints match the site
- [ ] Accessibility audit signed off

## The one-sentence test
Before shipping any page, ask: **would a Responsable Qualité at a 200-person agri-food company, on a mid-range
Android, in 90 seconds, conclude that this cabinet can get them certified?**
If not, the problem is content or hierarchy — not the colour.
