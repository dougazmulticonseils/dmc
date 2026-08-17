# Backlog - Site web DMC

Mise à jour du 15/08/2026. Le site est **fonctionnellement complet** :
23 routes, 51 pages générées, build vert, recette automatisée passée,
**7/7 pages sous les seuils de performance**, aucun écart entre Chromium,
Firefox et WebKit. Ce qui reste tient en trois listes courtes.

Vue d'ensemble du projet : [09-plan-overview.md](09-plan-overview.md) ·
Exigences : [04-prd.md](04-prd.md) · Guide client : [12-guide-cms.md](12-guide-cms.md)

---

## 1. Ce qui est livré

| Domaine | État |
|---|---|
| **Socle** | Next.js 16, React 19, Tailwind 4. CMS Keystatic : normes, formations, sessions, ressources, actualités, réglages. Contenu en fichiers versionnés, sans base de données |
| **Identité** | Logo + 12 déclinaisons, palette conforme AA, Source Serif 4 + Inter, tokens centralisés |
| **Pages** | Accueil · à propos · page expert · 4 services · 9 normes · 15 formations · ressources · actualités · références · contact · devis · rendez-vous · inscription · légales · 404 |
| **Conversion** | 4 formulaires typés, validation serveur, pot de miel, écran de confirmation, pré-remplissage depuis les fiches, demandes stockées |
| **Sessions** | Le client planifie une date dans le CMS → le bouton « S'inscrire » et le tableau apparaissent seuls. Sans session, retour au devis |
| **Recherche** | Recherche du site (header) et recherche + 4 tris sur le catalogue, insensibles aux accents, filtrage par URL |
| **SEO** | `sitemap.xml` et `robots.txt` générés depuis le CMS, JSON-LD Organization / LocalBusiness / Person / Service / Course / FAQPage / Article / BreadcrumbList, image Open Graph, métadonnées uniques et calibrées |
| **Visuel** | Étagère 3D des normes en CSS pur (survol, clavier, glisser ; couleur de reliure éditable au CMS), cartes de service et de norme à fond photographique, frise de la démarche en cinq étapes, 13 photographies sous licence Pexels |
| **Recette** | Audit automatisé ([tools/recette.mjs](../tools/recette.mjs)) : 0 lien cassé, 0 doublon de titre, 1 `h1` par page, tous les `alt` et libellés présents, 0 débordement mobile, 0 défaut de contraste mesurable |
| **Navigateurs** | [tools/navigateurs.mjs](../tools/navigateurs.mjs) : Chromium, Firefox et WebKit - 8 propriétés CSS critiques supportées partout, étagère 3D fonctionnelle sur les trois moteurs |
| **Performance** | Mesurée sur production, 4G bridée, CPU ×4 ([tools/perf.mjs](../tools/perf.mjs)) : **7/7 pages** sous les seuils, CLS ≈ 0 |
| **Documentation** | 12 documents, guide client CMS, 85 captures concurrents, scripts de recette, perf, vidéo et identité |

---

## 2. Ce qui reste - technique

Par ordre de priorité.

| # | Tâche | Pourquoi maintenant | Bloqué par |
|---|---|---|---|
| **T1** | **Renseigner les identifiants SMTP** et vérifier une réception réelle | Le code d'envoi est écrit et testé de bout en bout ; il ne manque que `SMTP_MOTDEPASSE`. Le test en boîte réelle, dossier indésirable compris, ne s'automatise pas | Achat du domaine |
| **T2** | **Déploiement + domaine** : Vercel/Netlify, `.tn` + `.com`, SSL, redirections canoniques | Le lien actuel est un tunnel éphémère | Dossier `.tn` client |
| **T3** | **Basculer le CMS en `storage: github`** | En local, le client ne peut pas éditer depuis la production | Dépôt créé |
| **T4** | **Ouvrir l'indexation** : retirer `robots.index:false` du layout, poser `NEXT_PUBLIC_INDEXABLE=1` | Le site est volontairement invisible aujourd'hui | Feu vert client |
| **T5** | **Emails professionnels** `contact@` + SPF/DKIM/DMARC | L'adresse Gmail nuit à la crédibilité et à la délivrabilité | Décision client (Q39) |
| **T6** | Renseigner `NEXT_PUBLIC_GA_ID` | Google Analytics 4 est branché et testé ; il ne manque que l'identifiant de mesure d'une propriété GA4 | Création du compte |
| **T7** | Écoute réelle sous NVDA ou VoiceOver | L'arbre d'accessibilité est audité et propre ; reste le jugement d'un utilisateur habitué, que l'outillage ne remplace pas | Poste équipé |

### Fait depuis la version précédente

| # | Tâche | Résultat |
|---|---|---|
| T7 | Cache serveur sur `/formations` | Mémoïsation de la lecture disque : LCP **3392 → 1816 ms**, TTFB 87 ms. 7/7 pages sous les seuils |
| T8 | Rendu MDX des articles | Branché sur `ContenuMdx`, vérifié sur un article de test (titres, gras, listes, citations) |
| T9 | Statut 404 réel sur `/keystatic` | Déjà réglé par [proxy.ts](../site/src/proxy.ts), confirmé à chaque contrôle de tunnel |
| T12 | Tests navigateurs réels | Firefox et WebKit installés, aucun écart relevé |
| — | **Aucun arrondi n'était appliqué sur le site** | `rounded-[--radius-card]` ne produit rien en Tailwind 4 : la syntaxe crochets attend une valeur, pas un nom de variable. 63 occurrences inertes dans 29 fichiers, corrigées en `rounded-card` / `rounded-bloc` / `rounded-btn` |
| — | Faux positifs de contraste | La recette écartait le texte posé sur photo en le comptant à tort. Elle distingue désormais « non mesurable » de « défaut », et le signale par page |
| T6 | Mesure d'audience Google Analytics 4 | Chargement conditionné au consentement, envoi manuel des vues de page (`send_page_view: false`) - la mesure automatique recompte la page d'entrée sur une application. Composant de suivi isolé sous `<Suspense>` pour ne pas faire basculer les 51 pages en rendu dynamique |
| T1 | Code d'envoi des demandes | SMTP via la boîte du domaine plutôt qu'un service transactionnel : à 10-20 messages/mois, un fournisseur tiers ajoute une clé d'API et un point de panne sans rien apporter. Vérifié de bout en bout contre un serveur SMTP factice. **Deux défauts trouvés au test** : aucun délai d'attente (le visiteur restait bloqué sur « Envoi en cours… » si le serveur ne répondait pas) et les champs internes de React (`$ACTION_KEY`) recopiés dans le courrier |
| T7 | Audit de l'arbre d'accessibilité | [tools/lecteur-ecran.mjs](../tools/lecteur-ecran.mjs) : repères, noms accessibles, hiérarchie des titres, ordre de tabulation, pièges au clavier. **Un défaut trouvé et corrigé** : l'étagère annonçait chaque norme trois fois, les faces de couverture répétant le dos |

### Reporté

| # | Tâche | Pourquoi maintenant | Bloqué par |
|---|---|---|---|
| **T10** | Google Business Profile + mise à jour des annuaires | Meilleur rapport effort/résultat du projet | Accès client |
| **T11** | Sauvegardes et supervision de disponibilité | — | Après T2 |

---

## 3. Ce qui reste - chez le client

Rien de tout cela n'est technique : le site fonctionne sans, mais ne peut pas
être mis en ligne avec.

| Attendu | Impact |
|---|---|
| **Validation des 15 fiches formation** (durées, programmes) | Contenu rédigé par nos soins, jamais validé. Éditable dans `/keystatic` |
| **Chiffres manquants** : certifications obtenues, personnes formées | Deux compteurs restent masqués |
| **Accord écrit** de chaque client dont le logo est affiché | Obligation avant publication |
| **Logo DRÄXLMAIER propre** | Le fichier actuel porte un filigrane « cleanpng » |
| **Photos sans filigrane** | Les photos de séance portent le logo d'un client |
| **Mentions légales** : adresse exacte, RC, matricule fiscal, hébergeur | Champs `[À COMPLÉTER]` en page |
| **3 témoignages + 2 cas clients** | Promis à un mois (Q18, Q20) |
| **Logo vectoriel** `.ai` / `.svg` | Impression, attestations |
| **Contenu réel des révisions ISO 9001/14001 2026** | À établir sur les textes officiels |
| **Dispositifs de financement vérifiés** | Ne rien publier de non vérifié |
| **Liste des clients** | Une seule référence publique trouvée : Marketing Méditerranée Tunisie. Le reste est sur le compte LinkedIn de Sami, inaccessible depuis l'extérieur |
| **Photographies propres à DMC** | 13 images du site viennent de banques libres (Pexels). Légal et sans attribution, mais générique : de vraies photos de missions vaudraient mieux |

---

## 4. Décisions ouvertes

| Sujet | État |
|---|---|
| **Contraste des boutons** | Blanc sur `#00BF63` = 2,43:1 contre 4,5:1 requis. Choix assumé pour garder la teinte du logo. Deux sorties documentées dans le code : texte `#04301E`, ou fond `#00733C` |
| **Phase design sautée** | Ni maquettes ni direction artistique validées : construit directement. À valider sur le rendu, ou produire les planches |
| **Libellés d'action** | Le hero dit « Réserver un RDV », le reste « Demander un devis ». Volontaire ou à uniformiser |
| **Prise de RDV réelle** | Le formulaire recueille des disponibilités ; la réservation automatique suppose un agenda tenu à jour |
| **ISO 13485 et ISO 21001** | Deux niches non disputées identifiées à l'analyse, absentes du site sur décision client. À rouvrir s'il y a du flux |
| **Budget et maintenance** | Q41 et Q44 toujours sans réponse |

---

## 5. Phase 2 - hors périmètre

Version anglaise · version arabe RTL · paiement en ligne · espace client ·
vérification d'attestation · portail de veille réglementaire · prise de RDV
automatisée · Google Ads · tableau de bord client.

---

## Historique

La version détaillée d'origine (298 items, 24 epics, estimations) reste
consultable dans l'historique Git de ce fichier. Elle a servi au cadrage ;
cette version-ci sert à finir.
