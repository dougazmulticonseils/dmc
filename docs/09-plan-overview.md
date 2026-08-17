# Plan directeur — Site web DMC

Vue d'ensemble du projet après cadrage. Le détail exécutable est dans [10-backlog.md](10-backlog.md).
Base : questionnaire client rempli le 05/08/2026 (49/56 réponses) + analyse concurrentielle + captures.

---

## 1. L'objectif en une ligne

Faire passer DMC de **2–3 demandes entrantes par mois par bouche-à-oreille** à **5 demandes qualifiées par
mois**, en rendant vérifiable en ligne une expertise qui existe depuis 2009 mais n'a aucune trace numérique.

## 2. Le positionnement (mots du client, Q8)

> **Moins cher qu'un grand cabinet, plus crédible qu'un consultant indépendant.**
> Le tarif face aux grands cabinets ; la notoriété et l'expertise de Sami Dougaz face aux indépendants.

Décliné en promesse publique :

> **Le cabinet tunisien pour les normes que les autres ne couvrent pas.**
> Depuis 2009, 100+ organisations accompagnées. Auditeur accrédité AFNOR.
> Qualité, environnement, sécurité, agroalimentaire — **et** cosmétiques (ISO 22716), dispositifs médicaux
> (ISO 13485), organismes de formation (ISO 21001), anti-corruption (ISO 37001).

Deux leviers, tous deux validés par le client :
- **L'expert nommé** — aucun concurrent ne met en avant une personne accréditée (Q8, Q19).
- **La transparence tarifaire** — prix, durées et programmes affichés (Q13). Un seul concurrent le fait.

## 3. Le modèle économique du site

C'est la découverte de cadrage la plus structurante (Q11 + Q14) :

```
   CA actuel                          Rôle sur le site
   ─────────                          ────────────────
   Conseil       60 %   ←─────────┐   OBJECTIF DE CONVERSION (devis)
   Formation     20 %   ──────────┘   CANAL D'ACQUISITION  ← « je veux la développer
   Audit         20 %                   pour la convertir en missions conseil »
   Veille         0 %                   Q14, mot pour mot
```

La formation ne pèse que 20 % du CA mais devient le **haut de tunnel**. Conséquence concrète : chaque fiche
formation doit proposer une sortie vers le conseil (« cette formation prépare à la certification ISO 45001 →
voir notre accompagnement »), pas seulement un bouton d'inscription. Le CTA global reste **« Demander un
devis »** (Q2).

Troisième brique demandée en propre : une **bibliothèque de ressources sur les normes** (Q1, Q23) — qui est
aussi le moteur SEO et le format le plus cité par les réponses IA.

## 4. Décisions verrouillées

| Sujet | Décision | Source |
|---|---|---|
| CTA principal | Demander un devis (conseil) | Q2 |
| Prix formations | **Affichés**, avec durées et programmes détaillés | Q13 |
| Attestation de formation | Délivrée, à mentionner | Q13 |
| Paiement en ligne | **Non** | Q33b |
| Marché | Tunisie uniquement | Q9 |
| Newsletter | Oui, émetteur identifié | Q34 |
| Édition par le client | Actualités + formations seulement | Q36 |
| Formulaires | Contact simple **et** devis qualifié | Q32 |
| Fonctions demandées | WhatsApp, catalogue PDF, vidéo de présentation, prise de RDV | Q35 |
| Décideurs | 2 (dont Sami) → 2 tours de validation | Q43 |
| Date butoir | Aucune | Q42 |
| Objectif chiffré | 5 demandes qualifiées/mois | Q4 |

## 5. Défauts appliqués sur les 4 contradictions — **à confirmer**

Le client n'a pas tranché ; j'applique la recommandation par défaut pour ne pas bloquer, chaque point reste
révisable sans coût tant que le développement n'a pas démarré.

| # | Contradiction | Défaut appliqué | Coût d'un changement d'avis |
|---|---|---|---|
| C1 | « Inter + intra » (Q12) mais pas de calendrier (Q12b), et inscription en ligne souhaitée (Q33) | **Formulaire de demande d'inscription par formation**, pas de calendrier ni de gestion de places. Calendrier en phase 2 | Faible avant le sprint 4, élevé après |
| C2 | Tunisie uniquement (Q9) mais FR + EN (Q31) | **FR seul au lancement**, routing i18n préparé. EN en phase 2 | Nul si décidé avant le build ; +30–40 % de contenu si ajouté après |
| C3 | Pas d'emails pro (Q39) alors qu'aucun domaine n'existe (Q37) | Tâche **incluse et recommandée** : une fois le domaine acheté, les emails coûtent quasi rien, et l'adresse Gmail coûte des affaires | Faible, à décider avant la mise en ligne |
| C4 | Logo vectoriel déclaré existant (Q26) mais PNG fourni | Déclinaisons produites à partir du PNG ; **le `.ai`/`.svg` reste à réclamer** | Bloquant pour l'impression, pas pour le web |

## 5 bis. Décisions du 06/08/2026

| Sujet | Décision | Effet |
|---|---|---|
| **Prix des formations** | **Non affichés au lancement** — revient sur Q13 | Le champ `prix` reste dans le modèle de contenu ; le renseigner suffira. Voir la compensation en [11-catalogue-formations.md](11-catalogue-formations.md) §6 |
| **Catalogue** | Le client fournit les titres, nous rédigeons tout le reste | 15 fiches rédigées, en attente de validation par Sami |
| **Domaine `.tn`** | Le client s'en charge — **développement démarré en local** | Le chantier build n'attend plus l'administratif |
| **Accréditations (2)** | 1. Sami : auditeur **et** consultant certifié AFAQ AFNOR · 2. **DMC est un centre de formation certifié** qui délivre des attestations aux personnes formées | Deux badges distincts : un pour la personne, un pour le cabinet. À faire figurer sur chaque fiche formation et sur la page expert |
| **Logos clients** | Carrousel construit avec des emplacements de démonstration ; le client transmettra le dossier ou les liens | Le design ne dépend plus de Q17 — risque R3 neutralisé |

## 6. Les cinq chantiers

Ils avancent en parallèle. Le chemin critique est le **contenu**, pas le code.

| Chantier | Contenu | Responsable |
|---|---|---|
| **A. Contenu** | Textes, catalogue formation complet, guides, cas clients | Nous (rédaction) → client (validation), puis client via CMS |
| **B. Design** | Identité, design system, maquettes | Nous |
| **C. Build** | Socle technique, CMS, pages, formulaires | Nous |
| **D. SEO & acquisition** | Architecture, balisage, GBP, liens, publication | Nous → client |
| **E. Admin** | Domaine, hébergement, emails, comptes, mentions légales | Client + nous |

## 7. Phases et jalons

**10 semaines** — deux de plus que l'estimation initiale, parce que le catalogue de formations doit être
**créé de zéro** (Q27 : aucune plaquette, aucun catalogue existant) alors qu'il doit contenir prix, durées et
programmes détaillés (Q13).

| Phase | Sem. | Sortie | Porte de sortie |
|---|---|---|---|
| **P0 — Cadrage** | 1 | Périmètre signé, contradictions C1–C4 tranchées, accès collectés | Devis signé |
| **P1 — Contenu & architecture** | 1–5 | Arborescence, mots-clés, **catalogue formation rédigé**, textes des 4 normes phares | 80 % des textes livrés |
| **P2 — Design** | 2–4 | Design system + 8 gabarits validés | Validation écrite, 2 tours max |
| **P3 — Build** | 4–8 | Site complet en préproduction, formulaires opérationnels | Recette interne passée |
| **P4 — Recette** | 8–9 | Tests navigateurs, perf, a11y, relecture FR | PV de recette signé |
| **P5 — Lancement** | 9–10 | Mise en ligne, GBP, annuaires, formation client | Site indexé, sauvegardes actives |
| **P6 — Acquisition** | 10+ | Publication hebdomadaire, liens, suivi positions | Revue à M+1, M+3, M+6 |

## 8. Ordre de construction

Ni alphabétique, ni « le plus facile d'abord » : potentiel de classement et valeur d'affaire d'abord.

| Vague | Pages | Pourquoi |
|---|---|---|
| **1** | Accueil · page Sami Dougaz · ISO 22716 · 13485 · 21001 · 37001 · devis · contact | Le différenciateur + les seules pages qui peuvent se classer en quelques mois |
| **2** | 6 autres normes · 4 services · références | Complète le cluster et la couche crédibilité |
| **3** | Catalogue + fiches formation · guide transition ISO 9001:2026 | Canal d'acquisition + le pari de timing |
| **4** | Actualités · guide financement · pages légales | Dépendant de réponses client encore ouvertes |

Mise en ligne possible à la fin de la vague 3.

## 9. Risques — les trois qui comptent

| # | Risque | Probabilité | Impact | Parade |
|---|---|---|---|---|
| **R1** | **Le catalogue formation n'est jamais produit.** Aucun document source (Q27), mais prix + programmes détaillés attendus (Q13) | Élevée | Bloque la vague 3 | Atelier de 2 h avec Sami pour 5 formations pilotes ; les autres suivent le même gabarit. Livrer le site sans les 20 formations plutôt que de tout retarder |
| **R2** | **Le rythme de publication d'1/semaine (Q30) retombe à zéro.** 52 contenus/an écrits par un consultant qui facture ses heures | Élevée | Newsletter vide = image dégradée ; SEO stagne | Transfert daté vers le client, gabarits pré-remplis, et rythme de repli assumé à 2/mois |
| **R3** | **Les logos clients n'arrivent jamais** (Q17 « tous détails plus tard ») | Moyenne | Perte de l'élément le plus convaincant du site | Plan B conçu dès maintenant : cartes anonymisées par secteur + compteurs. Le design ne doit pas dépendre des logos |

Risques secondaires : chiffres de compteurs incomplets (Q16 : seulement « 2009, +100 clients »), aucune
référence visuelle fournie (Q21/24/25 sans réponse → la direction artistique sort de l'atelier), validation
de Sami requise sur les chiffres publics et les accréditations — le questionnaire a été rempli par Haroun.

## 10. Definition of Done

Une tâche n'est terminée que si :
1. elle fonctionne sur mobile 375 px **et** desktop ;
2. le texte français est relu (zéro faute — le client vend de la rigueur) ;
3. le contraste respecte WCAG AA et le focus clavier est visible ;
4. les balises `title`/`meta`/JSON-LD sont renseignées si c'est une page ;
5. elle est liée depuis au moins 2 autres pages si c'est une page ;
6. elle a été vue en préproduction par le client si elle est visible.

## 11. Ce qui reste à obtenir du client

- [ ] Logos clients autorisés + accord écrit (Q17)
- [ ] Chiffres manquants : certifications obtenues, personnes formées (Q16)
- [ ] 3 témoignages (Q18, promis)
- [ ] Cas clients (Q20, annoncés à 1 mois)
- [ ] Logo vectoriel `.ai`/`.svg` (Q26)
- [ ] Attestations d'accréditation AFNOR en numérique (Q19)
- [ ] Photos existantes + droits (Q28)
- [ ] Arbitrage des contradictions C1–C4
- [ ] Enveloppe budgétaire (Q41, à discuter de vive voix)
- [ ] Décision maintenance post-lancement (Q44, sans réponse)
