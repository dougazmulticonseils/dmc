# Brand — logo DMC

Déclinaisons générées à partir du logo fourni par le client, via
[../tools/brand-assets.ps1](../tools/brand-assets.ps1).
Règles d'usage complètes dans [../docs/08-ui-ux-visual-identity.md](../docs/08-ui-ux-visual-identity.md) §2.2–2.3.

## Quel fichier utiliser

| Fichier | Taille | Quand |
|---|---|---|
| `logo-dmc.png` | 1600 × 697 | Header et fonds **blancs / très clairs uniquement** |
| `logo-dmc@1x.png` | 800 × 348 | Même usage, écrans non-retina, emails |
| `logo-dmc-knockout.png` | 1600 × 697 | Vert de marque, contreforme transparente — **tous fonds** |
| `logo-dmc-blanc.png` | 1600 × 697 | Header/footer navy, documents sombres, fonds photo |
| `logo-dmc-ink.png` | 1600 × 697 | Monochrome `#0B2239` — impression, attestations, tampons, gravure |
| `mark-dmc-512.png` | 512 × 512 | Avatar LinkedIn / Facebook / WhatsApp, app icon |
| `mark-dmc-blanc.png` | 512 × 512 | Avatar sur fond sombre |
| `favicon-180.png` | 180 × 180 | `apple-touch-icon` |
| `favicon-32.png` | 32 × 32 | Favicon navigateur |
| `favicon-16.png` | 16 × 16 | Favicon onglet |
| `source/logo-dmc-original-4000.png` | 4000 × 4000 | Source client — **ne pas utiliser tel quel** (90 % de vide) |
| `source/logo-dmc-variante-degrade-4000.png` | 4000 × 4000 | Variante dégradé, **non retenue** — archivée |

## Trois règles

1. **Ne jamais poser `logo-dmc.png` sur un fond sombre.** La contreforme du « D » est blanche opaque :
   elle laisse apparaître un « D » blanc. Utiliser `-knockout` ou `-blanc`.
2. **Sous 64 px de large, utiliser le monogramme seul.** « Dmc. » devient illisible.
3. **Le vert `#00BF63` n'est jamais une couleur de texte ou de bouton sur blanc** (2,43:1, sous le seuil
   WCAG). Pour tout ce qui se clique : `#008544` ou `#00753D`. Détail dans le doc 08 §2.3.

## À demander au client

- [ ] **Le fichier vectoriel (SVG / AI / EPS).** Le source est un PNG : suffisant pour le web, juste à la
      limite pour une attestation A4 à 300 dpi, insuffisant au-delà (kakémono, tampon, sérigraphie).
- [ ] **Un lockup avec la raison sociale complète.** « Dmc. » ne dit pas *Dougaz Multi Conseils* à quelqu'un
      qui ne connaît pas le cabinet. Le nom complet doit accompagner le monogramme dans le header,
      la signature email et le pied de page.

## Régénérer

```powershell
powershell -ExecutionPolicy Bypass -File tools\brand-assets.ps1
```
