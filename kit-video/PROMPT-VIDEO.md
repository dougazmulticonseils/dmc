# Film institutionnel DMC — prompts prêts à coller

Six plans de 10 secondes, à générer séparément puis à monter. Les générateurs
gratuits ne produisent pas plus de 10 s par clip : la vidéo se construit plan par
plan, jamais d'un bloc.

**Les prompts sont en anglais** — les modèles y répondent nettement mieux. La voix
off reste en français.

---

## Bloc de style

À coller **en tête de chaque plan**, sans rien y changer d'un plan à l'autre :
c'est ce qui donne aux six clips l'air d'appartenir au même film.

```
Cinematic corporate brand film, premium and understated. 4K, shallow depth of
field, smooth gimbal or drone movement, warm golden-hour light.
Mediterranean North African setting, Tunisia.
Color palette: emerald green (#00BF63), deep navy ink (#0B2239), white walls,
subtle warm highlights.
No text, no logos, no watermarks, no captions on screen.
```

> **Pourquoi « no text, no logos »** : les modèles déforment systématiquement les
> lettres et les marques. Le logo et les textes s'ajoutent au montage.

---

## Les six plans

### 1 — Ouverture

```
Aerial drone shot slowly descending over the white rooftops of Tunis at sunrise,
Mediterranean coastline in the distance, soft haze, establishing shot.
```

### 2 — Le lieu de travail

```
Slow tracking shot through a bright modern meeting room, a consultant and three
client managers gathered around printed process charts on a large table, natural
light through tall windows, focused and calm atmosphere.
```

### 3 — La méthode

```
Close-up of hands on a tablet displaying an abstract process flow diagram with
indicator curves, soft green glow reflecting on the fingers, shallow focus.
```

### 4 — La relation

```
Two professionals shaking hands after a meeting, genuine warm smile, glass-walled
meeting room, colleagues blurred in the bokeh background.
```

### 5 — Le cœur du métier

C'est le plan qui distingue ce film de n'importe quel film d'entreprise. Un audit
ISO se *voit* : quelqu'un marche dans un atelier, observe, interroge, note.

```
An auditor in business attire walking slowly along a food production line,
tablet in hand, observing an operator at work and asking a question, stainless
steel equipment, clean industrial lighting, documentary feel.
```

**Variante industrie lourde**, si vous préférez ce registre :

```
An auditor with a tablet inspecting a control panel in a manufacturing plant
beside a technician in safety gear, industrial lighting, documentary feel.
```

### 6 — La portée

```
Slow-motion wide shot of a small professional team walking out of a modern
building into open daylight, low camera angle, large area of clear sky in the
upper centre of the frame left empty.
```

> Le ciel vide du plan 6 n'est pas décoratif : c'est l'emplacement du logo au
> montage. Sans cet espace réservé, le logo se pose sur un visage ou un mur chargé.

---

## Plans de réserve

Six clips à 10 s font exactement 60 s, sans marge. Les transitions en mangent
toujours 3 à 5. **Générez-en huit** et gardez les meilleurs.

```
7. Slow push-in on a certificate frame being hung on an office wall, hands
   visible, warm light, shallow focus.

8. Time-lapse of a busy Tunis business district at dusk, lights turning on,
   smooth motion, wide shot.
```

---

## Voix off

**168 mots, environ 66 secondes** à un débit posé de 150 mots par minute. À
enregistrer en français.

> Au cœur de Tunis, Dougaz Multi Conseils accompagne les organisations vers les
> normes internationales de management.
>
> Depuis 2009, nous avons conduit plus de cent organisations jusqu'à leur
> certification. Conseil, audit, formation, veille normative : quatre métiers,
> une seule exigence.
>
> Ici, la rigueur d'un auditeur certifié transforme une contrainte en avantage.
> Un diagnostic honnête, une échéance ferme, et des équipes qui savent tenir le
> système une fois que nous sommes partis.
>
> Car nous construisons ce système avec les vôtres, jamais à leur place. C'est la
> seule façon qu'il reste vivant après l'audit, et pas seulement le jour de
> l'audit.
>
> De l'ISO 9001 aux référentiels que peu de cabinets tunisiens pratiquent —
> cosmétiques, relation client, anti-corruption — nous couvrons le chemin entier,
> en Tunisie et à l'international.
>
> Dougaz Multi Conseils. La seule expertise dont vous aurez besoin.
>
> dougazmulticonseil.tn

### Deux vérifications avant enregistrement

**« plus de cent organisations »** — ce chiffre vient du site, où il a été saisi
sans source. Il doit être confirmé par Sami Dougaz avant d'être prononcé dans un
film diffusé. Un chiffre invérifiable dans une vidéo institutionnelle est plus
exposé qu'un chiffre sur une page web : il se cite, se rediffuse, et ne se
corrige plus.

**« auditeur certifié »** — formulation volontairement générique. Ne **jamais**
écrire ni dire « certifié AFAQ AFNOR » : cette mention figurait sur le site,
elle était inexacte, et elle en a été retirée le 27 août 2026. Les registres
réellement détenus sont IRCA et ICA ; les intitulés exacts restent à fournir par
le cabinet. Tant qu'ils ne le sont pas, on reste au générique.

---

## Textes à incruster au montage

Jamais dans la génération — uniquement dans CapCut, Canva ou DaVinci.

| Moment | Texte |
|---|---|
| Fin du plan 1 | *Tunis, depuis 2009* |
| Sur le plan 5 | *Conseil · Audit · Formation · Veille* |
| Plan final | Logo `logos/logo-dmc-blanc.png` + `dougazmulticonseil.tn` + `+216 28 701 729` |

Polices de la charte : **Source Serif 4** pour les titres, **Inter** pour le
reste. Les deux sont gratuites sur Google Fonts.

> ⚠️ Le domaine `dougazmulticonseil.tn` **n'est pas encore actif** — son
> enregistrement attend un dossier auprès du registre tunisien. Ne diffusez pas
> le film avant qu'il ne réponde, sinon l'appel à l'action renvoie dans le vide.

---

## Montage

1. Les six plans dans l'ordre, coupes franches ou fondus courts de 0,3 s.
2. Voix off sur toute la durée, musique d'ambiance à -18 dB sous la voix.
3. Étalonnage léger vers le vert-émeraude pour raccorder les clips entre eux :
   les générateurs ne rendent jamais deux plans exactement de la même teinte.
4. Logo en incrustation sur les trois dernières secondes, dans le ciel réservé
   du plan 6.
5. Export **1920×1080, 25 ou 30 im/s, H.264**. Prévoir une version carrée 1:1 et
   une version verticale 9:16 pour les réseaux — recadrer en gardant le sujet au
   centre.

**Filigranes** : la plupart des offres gratuites en ajoutent un et réservent
l'usage commercial aux formules payantes. Pour un film institutionnel diffusé,
vérifiez les conditions de chaque outil avant publication — c'est le point qui
fait échouer ce genre de projet en fin de parcours.
