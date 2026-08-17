# Scope checklist — include / skip / later

Print this and go through it **with the client** in the kickoff (minute 55–70). Tick the boxes together and
have them sign it. Anything not ticked is a paid change request. Recommendation column = my default answer
based on a 2–10 person consulting firm in Tunisia with no in-house marketing.

Legend: ✅ include in v1 · 🕓 phase 2 · ❌ don't build

---

## Pages

| Item | Reco | Why |
|---|:--:|---|
| Accueil | ✅ | — |
| À propos / Le cabinet | ✅ | Seniority since 2009 is a selling point |
| **Page dédiée « Sami Dougaz / notre expert »** | ✅ | Accreditations are the differentiator; neither competitor has this |
| Hub Services (4 piliers) | ✅ | — |
| **1 page par norme (×8–10)** | ✅ | The SEO engine. Skipping this = an invisible site |
| Catalogue formations | ✅ | Second revenue line |
| Fiche formation individuelle | ✅ | Ranks on long-tail, sendable as a link in sales emails |
| Calendrier des sessions | 🕓 | Only if inter-entreprise sessions actually exist (Q12) |
| Références / clients | ✅ | Highest-credibility block on the whole site |
| Études de cas détaillées | 🕓 | Start with 1–2; more later |
| **Hub `/ressources` + guides de fond** | ✅ | Pilier SEO et format le plus cité par les réponses IA. Distinct des actualités : evergreen, long, linkable |
| Guide « Transition ISO 9001:2026 » | ✅ | Le pari de timing — à publier à M+1 maximum |
| Guide « Financer sa certification ISO en Tunisie » | ✅ | Plus forte intention commerciale du site. Conditionné à des schémas vérifiés (🔴 Q9 du PRD) |
| Actualités / veille | ✅ | Needed for SEO freshness — but only if someone writes |
| Contact | ✅ | — |
| Demande de devis (page dédiée) | ✅ | Qualifies leads before the first call |
| FAQ globale | 🕓 | Prefer FAQ blocks inside each norme page |
| Recrutement / carrières | ❌ | 2–10 employees, no hiring pipeline |
| Mentions légales + confidentialité | ✅ | Legally required |
| Plan du site (HTML) | ❌ | sitemap.xml is enough |

## Features

| Item | Reco | Why |
|---|:--:|---|
| Formulaire de contact | ✅ | — |
| Formulaire de devis qualifié (norme, effectif, secteur, échéance) | ✅ | Turns a lead into a briefed sales call |
| Emails transactionnels via API (Resend/Postmark) + autorépondeur | ✅ | Host `mail()` silently lands in spam — lost leads |
| Clic-pour-appeler + **WhatsApp** | ✅ | Dominant B2B first-contact channel in Tunisia |
| Google Maps | ✅ | Local credibility |
| CMS (actus, formations, références) | ✅ | Otherwise they call you for every comma |
| Filtres catalogue formations | ✅ | Once >15 formations it's unusable without |
| Recherche interne | 🕓 | Not before ~40 pages of content |
| Mur de logos clients | ✅ | Conditional on authorizations (Q17) |
| Compteurs chiffrés animés | ✅ | Only with figures the client will defend publicly |
| Témoignages **avec lien LinkedIn vérifiable** | ✅ | Conditional on collection (Q18). Le lien vaut 10× une citation anonyme — seul Karray le fait |
| Bloc FAQ sur chaque page norme | ✅ | Un seul concurrent a des FAQ. Convertit + format le plus cité par les IA |
| Fil « Missions récentes » | ✅ | Faible effort, prouve l'activité, génère du contenu frais. Anonymisable |
| Bascule INTER / INTRA / sur-mesure sur les fiches formation | ✅ | 3 modes d'achat = 3 CTA. Modèle AFNOR |
| Newsletter / veille par email | 🕓 | Only if a named person commits to sending it — an empty newsletter hurts |
| Téléchargement plaquette / catalogue PDF | ✅ | Buyers forward PDFs internally |
| Formulaire d'inscription à une session | 🕓 | After the calendar exists |
| **Paiement en ligne** | ❌ | Tunisian PSP + bank file = weeks of admin; B2B training is invoiced anyway |
| Espace client / téléchargement sécurisé | ❌ | No demand at this size; big auth/maintenance cost |
| Prise de RDV en ligne (Cal.com) | 🕓 | Nice-to-have; only if Sami will keep a calendar current |
| Live chat | ❌ | Nobody to staff it — WhatsApp does the job |
| Chatbot IA | ❌ | Zero credibility gain, real maintenance cost, hallucination risk on ISO advice |
| Commentaires sur les articles | ❌ | Spam magnet, no B2B value |
| Popup newsletter à l'arrivée | ❌ | Hurts conversion and SEO on mobile |
| Carrousel hero | ❌ | Users ignore slides 2+; slows LCP |
| Animations lourdes / parallax | ❌ | Budget goes to content and photos instead |
| Mode sombre | ❌ | Irrelevant for a B2B brochure site |

## Languages

| Item | Reco | Why |
|---|:--:|---|
| Français | ✅ | Business language of the sector — both competitors are FR-only |
| Arabe | 🕓 | Useful for public-sector/administration; doubles content cost |
| Anglais | 🕓 | Only if they target export / Afrique subsaharienne (Q9) |
| i18n-ready routing built in v1 | ✅ | Cheap now, expensive to retrofit |

## SEO / marketing

| Item | Reco | Why |
|---|:--:|---|
| Technical SEO (meta, sitemap, robots, canonical, OG) | ✅ | Non-negotiable |
| JSON-LD Organization / LocalBusiness / Course / FAQ | ✅ | Rich results on training and FAQ queries |
| **Google Business Profile** | ✅ | Highest ROI/effort ratio of the whole project |
| Google Search Console | ✅ | — |
| Analytics + consent banner | ✅ | Legally required if you track |
| Directory listings (tunisie-formation, annuaires pro) | ✅ | Already listed — update with the new URL |
| Content plan (2 articles/month) | 🕓 | Propose as a retainer; don't promise if nobody writes |
| Google Ads | 🕓 | Post-launch, only with a real budget |
| Auto-post to LinkedIn | ❌ | Manual posting from Sami's account performs better |

## Technical / admin

| Item | Reco | Why |
|---|:--:|---|
| Nom de domaine `.tn` | ✅ | Local credibility — **start the paperwork in week 1** |
| `.com` en redirection | ✅ | Insurance against `.tn` delays; protects the brand |
| Emails pro (contact@…) + SPF/DKIM/DMARC | ✅ | Gmail/Topnet addresses cost them deals |
| HTTPS + backups + monitoring | ✅ | — |
| Staging environment (noindex, password) | ✅ | — |
| Contrat de maintenance | ✅ | Propose it; a site nobody updates dies in 18 months |
| Formation client + guide écrit | ✅ | 1h + 2 pages, prevents endless support requests |
| Hébergement local en Tunisie | ❌ | Slower and pricier than Vercel/Netlify unless legally required |

---

## Sign-off

```
Périmètre validé le ____________

Pour DMC : ____________________        Prestataire : ____________________

Toute demande hors de cette liste fait l'objet d'un devis complémentaire.
Nombre de cycles de révision design inclus : 2
```
