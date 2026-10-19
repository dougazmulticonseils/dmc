# Identité DMC — tout ce qui remplit les crochets

Extrait du code du site, pas de ma mémoire. Chaque valeur indique sa source.

---

## L'entreprise

| Champ | Valeur | Source |
|---|---|---|
| Nom | Dougaz Multi Conseils | — |
| Sigle | DMC | — |
| Secteur | Conseil, formation et audit en systèmes de management ISO | — |
| Ville | Tunis, Tunisie | `content/parametres.json` |
| Année de création | 2009 | `content/parametres.json` |
| Slogan | La seule expertise dont vous aurez besoin | titre H1 de l'accueil |
| Signature | Conseil, formation, audit et évaluation ISO en Tunisie et à l'international, par des auditeurs certifiés | `Hero.tsx` |
| Téléphone | +216 28 701 729 | `content/parametres.json` |
| Site | dougazmulticonseil.tn ⚠️ pas encore actif | `src/lib/site.ts` |

### Les quatre métiers

1. **Conseil & accompagnement** — du diagnostic à l'obtention du certificat
2. **Audit & évaluation** — audits à blanc, audits internes externalisés, audits fournisseurs
3. **Formation** — inter-entreprises, intra, sur mesure
4. **Veille normative** — anticiper les révisions plutôt que les subir

*Source : `src/data/services.ts`*

---

## Couleurs

Relevées dans `src/app/globals.css`.

| Rôle | HEX | Note |
|---|---|---|
| **Vert du logo** | `#00BF63` | fond uniquement — 2,43:1 sur blanc, jamais en texte |
| Encre sur vert | `#04301E` | le texte qui se pose sur le vert du logo |
| Vert lisible | `#00733C` | 5,7:1 — c'est le vert à employer pour du texte |
| Vert clair | `#7FE8B4` | texte vert sur fond sombre |
| **Encre** | `#0B2239` | bleu nuit, couleur des titres |
| Encre claire | `#5D6C82` | texte secondaire |
| Fond clair | `#F6F8FA` | |
| Blanc | `#FFFFFF` | |

**Pour le film** : `#00BF63` et `#0B2239` sont les deux couleurs à donner au
générateur. Pour tout texte incrusté au montage, utiliser `#00733C` et non
`#00BF63` — le vert du logo est illisible en petit sur clair.

---

## Polices

- **Source Serif 4** — titres. Gratuite, Google Fonts.
- **Inter** — corps de texte et interface. Gratuite, Google Fonts.

---

## Chiffres

| Chiffre | Valeur | À vérifier ? |
|---|---|---|
| Année de création | 2009 | non |
| Organisations accompagnées | 100+ | ⚠️ **oui** — saisi sans source |
| Domaines d'intervention | 4 | non, comptés dans le code |
| Formations au catalogue | 15 | non, comptées dans le contenu |
| Normes publiées | 9 (+3 en attente de validation) | non |
| Délai de réponse annoncé | 48 heures ouvrées | non, promesse du site |
| Certifications délivrées | *non renseigné* | champ vide dans le CMS |
| Personnes formées | *non renseigné* | champ vide dans le CMS |

Les deux derniers champs sont vides dans `content/parametres.json`. Si Sami les
renseigne, ce sont de bons chiffres pour une voix off — à condition qu'ils
soient défendables.

---

## Ce qu'il ne faut pas dire

**« Certifié AFAQ AFNOR »** — cette mention figurait à 27 endroits sur le site.
Elle était inexacte et a été retirée le 27 août 2026 : les registres réellement
détenus sont **IRCA** et **ICA**. Leurs intitulés exacts n'ont pas encore été
fournis par le cabinet.

En attendant, la formulation validée est **« auditeurs certifiés »** — exacte,
sans nommer d'organisme. AFAQ AFNOR figure désormais parmi les partenaires,
pas parmi les accréditations.

C'est la seule erreur factuelle qu'ait connue ce projet. Elle ne doit pas
réapparaître dans un film, où elle serait bien plus difficile à corriger que
sur une page web.
