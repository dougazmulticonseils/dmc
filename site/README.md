# Site DMC — application Next.js

Next.js 16 · React 19 · Tailwind 4 · CMS Keystatic.
Contexte et exigences : [../docs/](../docs/) · Backlog : [../docs/10-backlog.md](../docs/10-backlog.md)

## Démarrer

```bash
npm run dev        # http://localhost:3000
npm run build      # vérifie types + génère les pages statiques
```

| URL | Contenu |
|---|---|
| `/` | Accueil (squelette — blocs expert, témoignages et ressources à venir) |
| `/formations` | Catalogue filtrable par domaine |
| `/formations/[slug]` | Fiche formation — 15 fiches |
| **`/keystatic`** | **Interface d'édition du contenu** |

## Modifier le contenu — pour le client

Tout se passe sur **`/keystatic`**. Aucune compétence technique requise, aucun mot de passe à
retenir en local.

| Section | Ce qu'on peut y faire |
|---|---|
| **Formations** | Créer, modifier, supprimer une fiche. Tous les champs sont éditables : titre, durée, objectifs, programme module par module, public, prérequis, modalités, attestation, tarif |
| **Actualités** | Rédiger un article avec un éditeur de texte enrichi |
| **Réglages** | Chiffres clés de la page d'accueil et coordonnées |

Deux comportements utiles à connaître :

- **Le tarif est masqué tant qu'il est vide.** Le renseigner suffit à l'afficher sur la fiche et dans
  le catalogue — aucune intervention technique. C'est ce qui permettra d'activer les prix plus tard
  sans coût.
- **Les compteurs vides ne s'affichent pas.** Tant que « certifications obtenues » n'est pas renseigné,
  le bloc ne montre pas un « 00 » comme le font deux sites concurrents : il n'affiche rien.

Le champ **« Référentiels au choix »** d'une formation mérite un mot : s'il est rempli, un sélecteur
apparaît automatiquement sur la fiche. C'est ce qui permet à la formation « Auditeur interne » de couvrir
8 normes dans une seule page au lieu de 8 pages presque identiques.

## Architecture

```
content/                     ← source de vérité du contenu, éditée via /keystatic
  formations/*.json            15 fiches
  parametres.json              chiffres clés, coordonnées
  articles/                    actualités
keystatic.config.ts          ← schéma du CMS (champs, libellés, validations)
src/
  app/
    (site)/                  ← le site public (header + footer)
    keystatic/               ← interface CMS (sans le chrome du site)
    api/keystatic/           ← API du CMS
  components/
  lib/content.ts             ← lecture du contenu, seul point d'accès aux données
```

Le contenu est stocké en **fichiers JSON versionnés avec le code** : pas de base de données, pas de
service externe, pas d'abonnement. Une sauvegarde du dépôt est une sauvegarde du contenu.

## Avant la mise en ligne

- [ ] `keystatic.config.ts` — passer `storage` de `{ kind: "local" }` à `{ kind: "github", repo: "…" }`
      pour que le client édite depuis le site en production (backlog E4-06)
- [ ] `src/app/layout.tsx` — **retirer `robots: { index: false }`** (backlog E21-10)
- [ ] `src/app/layout.tsx` — confirmer `metadataBase` avec le domaine réel (E1-01)
- [ ] `src/components/Footer.tsx` — adresse exacte et email professionnel (E19-01, E1-07)
- [ ] `src/components/LogoWall.tsx` — remplacer les emplacements de démonstration par les vrais logos,
      après autorisation écrite de chaque client (E12-10, E19-08)
- [ ] `src/components/Header.tsx` — intégrer le lockup avec la raison sociale complète (E2-02)

## Conventions

- **Le vert de marque `#00BF63` ne sert jamais de couleur de texte ou de fond de bouton sur blanc**
  (2,43:1, sous le seuil WCAG). Utiliser `brand-700` ou `brand-800`. Détail :
  [../docs/08-ui-ux-visual-identity.md](../docs/08-ui-ux-visual-identity.md) §2.3
- Pas de carrousel, pas de compteur animé, pas de dégradé décoratif (doc 08 §1.5)
- Toute page doit être liée depuis au moins deux autres (doc 07 §2.3)
- Le focus clavier visible ne se supprime jamais
