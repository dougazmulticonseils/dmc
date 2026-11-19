# Kit vidéo DMC

Tout ce qu'il faut pour produire le film institutionnel, rassemblé le 21/09/2026
depuis le code et le contenu du site.

```
kit-video/
├── PROMPT-VIDEO.md          les six prompts remplis, la voix off, le montage
├── IDENTITE.md              couleurs, polices, chiffres, ce qu'il ne faut pas dire
├── logos/                   6 fichiers, toutes déclinaisons
├── photos-utilisables/      16 images exploitables
└── quarantaine-droits/      10 fichiers à NE PAS diffuser
```

---

## Les logos

Six déclinaisons, toutes en PNG à fond transparent.

| Fichier | Dimensions | Employer sur |
|---|---|---|
| `logo-dmc.png` | 1600 × 697 | fond clair |
| `logo-dmc-blanc.png` | 1600 × 697 | **fond sombre — c'est celui du film** |
| `logo-dmc-ink.png` | 1600 × 697 | fond clair, version encre |
| `logo-dmc-knockout.png` | 1600 × 697 | détourage |
| `mark-dmc-512.png` | 512 × 512 | symbole seul, sans le nom |
| `mark-dmc-blanc.png` | 512 × 512 | symbole seul, fond sombre |

⚠️ **Aucun SVG n'existe.** 1600 px de large suffisent pour une incrustation en
1080p, et même en 4K si le logo n'occupe pas plus du tiers de la largeur. Au-delà,
il pixellise. Si le cabinet possède le fichier vectoriel d'origine, c'est le
moment de le demander — cela resservira bien au-delà de ce film.

---

## Les photos

**`photos-utilisables/`** — 16 images.

- `normes/` (9) et `services/` (5) : illustrations choisies pour le site, réputées
  libres de droits d'après l'historique du projet. **À reconfirmer** avant
  diffusion commerciale : un usage web et un usage dans un film n'ont pas
  toujours la même licence.
- `portrait/sami-dougaz.jpg` : portrait du fondateur, fourni par le cabinet.
- `hero-montagnes-v2.jpg` : image d'accueil, 2560 × 1440. Provenance non
  documentée dans le code — à confirmer.

**`quarantaine-droits/`** — 10 fichiers, copiés pour référence, **à ne jamais
diffuser** :

| Fichier | Problème |
|---|---|
| `animation-anti-corruption.jpg` | filigrane « Tunisie Transformateurs » |
| `formation-iso-26000.jpg` | filigrane « Tunisie Transformateurs » |
| `formation-iso-37001.jpg` | filigrane « Tunisie Transformateurs » |
| `atelier-normes.jpg` | filigrane « Tunisie Transformateurs » |
| `production-bpf.webp` | provenance ksb.com, droits non acquis |
| `logos-clients/` (5) | marques de tiers — Poulina, DRÄXLMAIER, ADWYA, AE Solar, Barista's |

Les quatre premières sont de **vraies photos de séances du cabinet** : ce sont
les meilleures images disponibles pour un film, mais elles portent le filigrane
d'un client. Demandez-lui les versions propres, ou son accord écrit — cela
débloquerait aussi leur usage sur le site, où le problème est identique.

Le logo DRÄXLMAIER porte en plus un filigrane commercial (« cleanpng ») incrusté
dans les zones transparentes.

---

## L'ordre de marche

1. **Lire `IDENTITE.md`** — notamment la dernière section, sur ce qu'il ne faut
   pas dire.
2. **Faire confirmer le chiffre « 100+ »** par Sami Dougaz. C'est la seule
   affirmation de la voix off qui ne soit pas vérifiable en l'état.
3. **Générer huit clips** avec les prompts de `PROMPT-VIDEO.md`, en gardant les
   six meilleurs. Compter deux à trois jours si vous restez sur les quotas
   gratuits.
4. **Enregistrer la voix off** en français.
5. **Monter**, incruster le logo et les textes, étalonner.
6. **Vérifier les licences** de chaque outil employé avant publication.

---

## Ce qui bloque la diffusion

Le film peut être produit dès maintenant. Il ne peut pas être **publié** tant que
`d-multiconseils.com` ne répond pas : l'appel à l'action final renverrait dans le
vide. Le domaine est enregistré depuis le 16/11/2026 ; il reste à faire pointer
la zone DNS vers l'hébergement du site — voir `docs/13-mise-en-ligne.md`.

Les images réelles resteront toujours supérieures aux plans générés. Si le
cabinet dispose de photos ou de rushes de ses propres missions, avec l'accord des
personnes filmées, ils valent mieux que n'importe quel prompt de ce dossier.
