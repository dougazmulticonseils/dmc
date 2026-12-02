import { config, collection, fields, singleton } from "@keystatic/core";

/**
 * CMS Keystatic - interface d'édition à /keystatic
 *
 * Le contenu est stocké en fichiers JSON dans /content, versionnés avec le code.
 * Pas de base de données, pas de service externe, pas de compte à créer.
 *
 * Périmètre d'édition côté client (Q36) : formations et actualités, plus les
 * chiffres clés du site. Le reste (normes, services) reste géré par nous.
 *
 * Deux modes de stockage, choisis par l'environnement :
 *
 * — Sans `KEYSTATIC_GITHUB_REPO`, l'édition écrit dans les fichiers locaux.
 *   C'est le mode de développement, et celui des aperçus partagés.
 *
 * — Avec, l'édition passe par l'API GitHub : chaque enregistrement devient un
 *   commit, l'hébergeur reconstruit, la modification est en ligne. C'est le
 *   mode de production.
 *
 * Le choix se fait sur une variable plutôt que sur `NODE_ENV` : un aperçu local
 * lancé en mode production ne doit pas se mettre à écrire dans le dépôt du
 * client. Rien ne bascule tant que la variable n'est pas posée chez l'hébergeur.
 *
 * La lecture, elle, ne change pas : le contenu est déployé avec le code, et
 * `createReader` le lit sur le disque du serveur dans les deux cas.
 */

/**
 * Préfixe `NEXT_PUBLIC_` obligatoire : ce fichier de configuration est chargé
 * des DEUX côtés - le serveur pour l'API, le navigateur pour l'interface
 * d'édition. Sans le préfixe, la variable n'existe pas dans le paquet client,
 * qui retombait silencieusement en stockage local pendant que le serveur, lui,
 * croyait être en mode GitHub. Le nom d'un dépôt n'est pas un secret ; les
 * identifiants de l'application, eux, restent côté serveur.
 */
const DEPOT = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as
  | `${string}/${string}`
  | undefined;

/**
 * Le dépôt, et lui seul, décide du mode de stockage.
 *
 * ⚠️ Cette condition a déjà exigé les trois secrets de l'application en plus
 * du dépôt. C'était un piège, et il s'est refermé le 01/12/2026, au premier
 * essai du CMS en production : « Unable to load collection - "Not Found" is
 * not valid JSON ».
 *
 * Ce fichier est évalué DES DEUX CÔTÉS - le serveur pour l'API, le navigateur
 * pour l'interface. Les trois secrets n'ont pas le préfixe `NEXT_PUBLIC_`, et
 * c'est exactement ce qu'il faut : ils n'ont rien à faire dans un paquet
 * client. Mais dans le navigateur ils valaient donc `undefined`, la condition
 * tombait à faux, et le client choisissait le stockage fichier pendant que le
 * serveur, lui, était en mode GitHub. Le client appelait alors
 * `/api/keystatic/tree`, route du mode fichier que le serveur ne sert pas :
 * 404, corps « Not Found », que Keystatic essayait de lire comme du JSON.
 *
 * En développement, `NODE_ENV === "development"` rendait la condition vraie
 * des deux côtés : le défaut y était structurellement invisible.
 *
 * La règle qui en découle : **la décision de stockage ne doit dépendre que de
 * variables `NEXT_PUBLIC_`**, les seules dont les deux côtés ont la même
 * lecture. Le contrôle des trois secrets n'a pas disparu pour autant - il vit
 * dans `src/proxy.ts`, côté serveur, où il ferme /keystatic en production tant
 * que la configuration est incomplète. C'est là sa place : un garde-barrière
 * ne se décide pas dans le navigateur de celui qui entre.
 */
export const GITHUB_PRET = Boolean(DEPOT);

const seo = fields.object(
  {
    metaTitle: fields.text({
      label: "Titre SEO",
      description: "60 caractères maximum. Apparaît dans les résultats Google.",
      validation: { length: { max: 70 } },
    }),
    metaDescription: fields.text({
      label: "Description SEO",
      description: "155 caractères maximum.",
      multiline: true,
      validation: { length: { max: 170 } },
    }),
  },
  { label: "Référencement" },
);

export default config({
  /**
   * ⚠️ `pathPrefix` n'est pas un confort : sans lui, le CMS branché sur GitHub
   * affiche zéro entrée partout, sur un écran par ailleurs parfaitement normal.
   *
   * Les collections déclarent `content/normes/*`. En stockage fichier, ce
   * chemin part de la racine du projet Keystatic - `site/` - et tombe juste.
   * En stockage GitHub, il part de la racine du DÉPÔT, où `content/` n'existe
   * pas : le contenu vit sous `site/content/`. Keystatic ne trouve rien et ne
   * s'en plaint pas, puisque zéro fichier est un résultat valide.
   *
   * Le préfixe ne s'applique qu'au stockage distant : le mode local continue
   * de résoudre depuis `site/`, et n'a donc rien à préfixer.
   *
   * Constaté le 01/12/2026, à la première connexion réussie à GitHub.
   */
  storage: DEPOT
    ? { kind: "github", repo: DEPOT, pathPrefix: "site" }
    : { kind: "local" },

  ui: {
    brand: { name: "Dougaz Multi Conseils" },
    navigation: {
      Contenus: ["normes", "formations", "sessions", "ressources", "articles"],
      Cabinet: ["personnes"],
      Réglages: ["parametres"],
    },
  },

  collections: {
    normes: collection({
      label: "Normes",
      slugField: "code",
      path: "content/normes/*",
      format: { data: "json" },
      columns: ["code", "intitule"],
      entryLayout: "form",
      schema: {
        code: fields.slug({
          name: { label: "Code", description: "Ex. « ISO 9001 »." },
          slug: {
            label: "Adresse de la page",
            description: "Ne plus la modifier une fois la page en ligne.",
          },
        }),
        intitule: fields.text({
          label: "Intitulé",
          description: "Ex. « Management de la qualité ».",
          validation: { isRequired: true },
        }),
        titre: fields.text({
          label: "Titre de la page (H1)",
          description:
            "Doit contenir la norme et « Tunisie ». Ex. « Certification ISO 9001 en Tunisie : accompagnement ».",
          validation: { isRequired: true },
        }),
        accroche: fields.text({
          label: "Accroche",
          description:
            "60 à 80 mots. Répond immédiatement à la question du visiteur - surtout pas « Bienvenue sur notre site ».",
          multiline: true,
        }),
        /**
         * L'illustration vivait dans TROIS dictionnaires du code, indexés par
         * slug : un pour la mosaïque de l'accueil, un pour la liste des
         * normes, un pour le carrousel des formations. Conséquences : changer
         * une image demandait un déploiement, et une norme ajoutée depuis le
         * CMS arrivait sans visuel sans que personne ne sache pourquoi - la
         * page répondait, la carte existait, elle était simplement vide.
         *
         * Les trois dictionnaires ont été supprimés le 01/12/2026 et leurs
         * valeurs écrites dans les fiches. C'est ce champ qui fait foi.
         */
        image: fields.image({
          label: "Illustration",
          directory: "public/photos/normes",
          publicPath: "/photos/normes/",
          description:
            "Format paysage. Sans image, la carte retombe sur un dégradé : rien ne casse, la norme s'affiche sans photo.",
        }),
        /**
         * Toutes les normes ne se certifient pas, et l'annoncer honnêtement
         * vaut mieux que de laisser planer l'ambiguïté : l'ISO 26000 ou
         * l'ISO 26800 énoncent des lignes directrices, l'ISO 14064 donne lieu
         * à une vérification par tierce partie et non à un certificat.
         * Publier « Certification ISO 26800 » serait faux, et faux sur le
         * terrain même où le cabinet vend sa crédibilité.
         */
        regime: fields.select({
          label: "Ce que la norme permet d'obtenir",
          description:
            "Détermine l'avertissement affiché en haut de la fiche. Dans le doute, vérifiez auprès de l'ISO : une norme de lignes directrices ne délivre jamais de certificat.",
          options: [
            { label: "Certification par un organisme accrédité", value: "certification" },
            { label: "Vérification par tierce partie (pas de certificat)", value: "verification" },
            { label: "Lignes directrices - non certifiable", value: "directives" },
          ],
          defaultValue: "certification",
        }),
        regimeNote: fields.text({
          label: "Précision sur ce régime",
          description:
            "Affichée en encadré sous l'accroche, uniquement si la norme n'est pas certifiable. Dire ce que le cabinet apporte malgré tout - accompagner la mise en œuvre, préparer la vérification.",
          multiline: true,
        }),
        resume: fields.text({
          label: "Résumé court",
          description: "Une phrase, affichée dans la grille des normes.",
          multiline: true,
        }),
        definition: fields.text({
          label: "Qu'est-ce que cette norme ?",
          description: "2 à 3 phrases factuelles. C'est le passage que les moteurs et les IA citent.",
          multiline: true,
        }),
        pourQui: fields.text({
          label: "Qui est concerné en Tunisie ?",
          multiline: true,
        }),
        secteurs: fields.array(fields.text({ label: "Secteur" }), {
          label: "Secteurs concernés",
          itemLabel: (p) => p.value || "Secteur",
        }),
        benefices: fields.array(fields.text({ label: "Bénéfice" }), {
          label: "Ce que la certification apporte",
          description: "Des faits concrets, pas des adjectifs.",
          itemLabel: (p) => p.value || "Bénéfice",
        }),
        /**
         * Ce qui gravite autour d'une norme sans être elle : labels nationaux,
         * dispositifs de notation, référentiels voisins qui se vérifient au
         * lieu de se certifier.
         *
         * Rassembler cela sur une seule page vaut mieux que d'en faire des
         * fiches minces : une page dense se référence mieux que trois pages
         * qui se disputent les mêmes requêtes. Sert surtout à la RSE, où le
         * paysage est morcelé et où le visiteur ne sait pas ce qui se certifie.
         */
        associes: fields.array(
          fields.object({
            nom: fields.text({ label: "Nom" }),
            organisme: fields.text({
              label: "Délivré par",
              description:
                "L'organisme exact. Attribuer un label au mauvais émetteur décrédibilise toute la page.",
            }),
            detail: fields.text({ label: "Ce qu'il atteste", multiline: true }),
          }),
          {
            label: "Labels et référentiels associés",
            itemLabel: (p) => p.fields.nom.value || "Label",
            description:
              "Affichés sous les bénéfices. Préciser pour chacun s'il donne lieu à un certificat, à une évaluation ou à une simple vérification.",
          },
        ),
        demarche: fields.array(
          fields.object({
            etape: fields.text({ label: "Étape" }),
            description: fields.text({ label: "Ce qui se passe", multiline: true }),
            duree: fields.text({ label: "Durée indicative" }),
          }),
          {
            label: "Notre démarche",
            description: "Chaque étape avec sa durée. Répond à l'objection n°1 des clients : le délai.",
            itemLabel: (p) => p.fields.etape.value || "Étape",
          },
        ),
        dureeIndicative: fields.text({
          label: "Durée totale indicative",
          description: "Ex. « 6 à 9 mois ». Aucun concurrent ne répond à cette question.",
        }),
        coutIndicatif: fields.text({
          label: "Coût indicatif",
          description: "Laisser vide si vous ne souhaitez pas communiquer de fourchette.",
        }),
        financements: fields.text({
          label: "Financements et programmes d'appui",
          description:
            "⚠️ Ne rien publier qui n'ait été vérifié. Laisser vide masque la section.",
          multiline: true,
        }),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: "Question" }),
            reponse: fields.text({ label: "Réponse", multiline: true }),
          }),
          {
            label: "Questions fréquentes",
            description:
              "5 à 8 vraies questions de clients. Format le plus repris par les réponses des IA.",
            itemLabel: (p) => p.fields.question.value || "Question",
          },
        ),
        formationsLiees: fields.array(fields.text({ label: "Identifiant" }), {
          label: "Formations associées",
          description: "Identifiants (slugs) des formations à proposer.",
          itemLabel: (p) => p.value || "Formation",
        }),
        phare: fields.checkbox({
          label: "Expertise rare",
          description: "Norme peu couverte par la concurrence - mise en avant.",
          defaultValue: false,
        }),
        brouillon: fields.checkbox({
          label: "Brouillon",
          description:
            "Coché : la page affiche un bandeau « contenu à rédiger » et n'est pas indexable.",
          defaultValue: true,
        }),
        ordre: fields.integer({ label: "Ordre d'affichage", defaultValue: 100 }),
        // Étagère 3D de la page Normes. Choix fermé plutôt que sélecteur libre :
        // chaque reliure est un couple fond + encre déjà vérifié en contraste.
        // Un vert clair choisi librement rendrait le titre illisible.
        reliure: fields.select({
          label: "Couleur du livre (étagère 3D)",
          description:
            "Couleur de la reliure sur la page Normes. « Automatique » met les expertises rares en vert et alterne les autres.",
          options: [
            { label: "Automatique", value: "auto" },
            { label: "Vert DMC", value: "phare" },
            { label: "Bleu encre", value: "encre" },
            { label: "Ivoire", value: "ivoire" },
          ],
          defaultValue: "auto",
        }),
        seo,
      },
    }),

    formations: collection({
      label: "Formations",
      slugField: "titreCourt",
      path: "content/formations/*",
      format: { data: "json" },
      columns: ["titreCourt", "domaine", "dureeJours"],
      entryLayout: "form",
      schema: {
        titreCourt: fields.slug({
          name: {
            label: "Titre court",
            description: "Affiché dans le catalogue. Ex. « ISO 9001 - mise en œuvre ».",
          },
          slug: {
            label: "Adresse de la page",
            description: "Ne plus la modifier une fois la page en ligne.",
          },
        }),
        titre: fields.text({
          label: "Titre complet",
          description: "Titre affiché en haut de la fiche (H1).",
          validation: { isRequired: true },
        }),
        /**
         * Même histoire que pour les normes : l'image vivait dans un
         * dictionnaire du code, avec cet avertissement en tête - « toute
         * formation pouvant figurer au carrousel doit avoir une entrée ici ».
         * Mettre une formation en avant depuis le CMS produisait donc une
         * diapositive noire, et il fallait nous appeler.
         *
         * Dossier distinct de celui des normes, bien que les fichiers soient
         * aujourd'hui les mêmes : le client doit pouvoir remplacer la photo
         * d'une formation sans toucher à celle de la norme qu'elle enseigne.
         */
        image: fields.image({
          label: "Illustration",
          directory: "public/photos/formations",
          publicPath: "/photos/formations/",
          description:
            "Format paysage, affichée au carrousel de l'accueil. Sans image, la formation ne peut pas y figurer.",
        }),
        domaine: fields.select({
          label: "Domaine",
          options: [
            { label: "Qualité", value: "Qualité" },
            { label: "Environnement", value: "Environnement" },
            { label: "Santé & sécurité", value: "Santé & sécurité" },
            { label: "Agroalimentaire", value: "Agroalimentaire" },
            { label: "Énergie", value: "Énergie" },
            { label: "Cosmétique", value: "Cosmétique" },
            { label: "Relation client", value: "Relation client" },
            { label: "Conformité", value: "Conformité" },
            { label: "RSE", value: "RSE" },
            { label: "Audit", value: "Audit" },
            { label: "Outils qualité", value: "Outils qualité" },
          ],
          defaultValue: "Qualité",
        }),
        resume: fields.text({
          label: "Résumé",
          description: "Une à deux phrases. Affiché dans le catalogue.",
          multiline: true,
          validation: { isRequired: true },
        }),
        dureeJours: fields.integer({
          label: "Durée (jours)",
          validation: { isRequired: true, min: 1, max: 20 },
        }),
        dureeHeures: fields.integer({
          label: "Durée (heures)",
          validation: { isRequired: true, min: 1, max: 200 },
        }),
        objectifs: fields.array(fields.text({ label: "Objectif" }), {
          label: "Objectifs pédagogiques",
          itemLabel: (p) => p.value || "Objectif",
        }),
        public: fields.array(fields.text({ label: "Public" }), {
          label: "Public concerné",
          itemLabel: (p) => p.value || "Public",
        }),
        prerequis: fields.text({
          label: "Prérequis",
          multiline: true,
        }),
        programme: fields.array(fields.text({ label: "Module" }), {
          label: "Programme détaillé",
          description: "Un module par ligne, dans l'ordre.",
          itemLabel: (p) => p.value || "Module",
        }),
        modalites: fields.multiselect({
          label: "Modalités",
          options: [
            { label: "Inter-entreprises", value: "inter" },
            { label: "Intra-entreprise", value: "intra" },
            { label: "Sur mesure", value: "sur-mesure" },
          ],
          defaultValue: ["inter", "intra", "sur-mesure"],
        }),
        attestation: fields.text({
          label: "Sanction de la formation",
          multiline: true,
        }),
        /** Déclinaison par référentiel - remplace 8 pages distinctes par un sélecteur */
        referentiels: fields.array(
          fields.object({
            code: fields.text({ label: "Référentiel", description: "Ex. ISO 9001" }),
            specificite: fields.text({
              label: "Ce qui change pour ce référentiel",
              multiline: true,
            }),
          }),
          {
            label: "Référentiels au choix",
            description:
              "À remplir uniquement pour les formations déclinables (ex. auditeur interne). Un sélecteur apparaît alors sur la fiche.",
            itemLabel: (p) => p.fields.code.value || "Référentiel",
          },
        ),
        normeLiee: fields.object(
          {
            code: fields.text({ label: "Code de la norme" }),
            href: fields.text({ label: "Lien vers la page norme" }),
            label: fields.text({ label: "Libellé du lien" }),
          },
          {
            label: "Passerelle vers le conseil",
            description:
              "Encadré de fin de fiche qui renvoie vers l'accompagnement. C'est ce qui transforme une formation en piste commerciale.",
          },
        ),
        formationsLiees: fields.array(fields.text({ label: "Identifiant" }), {
          label: "Formations liées",
          description: "Identifiants (slugs) des formations à suggérer.",
          itemLabel: (p) => p.value || "Formation",
        }),
        // Fusionne l'ancienne case « Expertise rare » : le niveau « rare » joue
        // désormais ce rôle. Un seul champ plutôt que deux qui se recoupaient,
        // et dont on ne savait plus lequel primait sur l'autre.
        niveau: fields.select({
          label: "Niveau",
          description:
            "Détermine le badge affiché dans le catalogue. « Rare » remplace l'ancienne case « Expertise rare ».",
          // Les libellés doivent reproduire ceux du médaillon affiché sur le
          // site (BadgeNiveau.tsx) : sans quoi on choisit « Avancé » ici et le
          // visiteur lit « Lead Implementer ».
          // « Lead Implementer » nomme un parcours certifiant, pas un niveau de
          // difficulté : à ne retenir que pour les formations qui en relèvent.
          options: [
            { label: "Initiation", value: "basique" },
            { label: "Lead Implementer", value: "avancee" },
            { label: "Expertise rare", value: "rare" },
          ],
          defaultValue: "basique",
        }),
        programmeCnfcpp: fields.file({
          label: "Programme au format CNFCPP",
          directory: "public/programmes",
          publicPath: "/programmes/",
          description:
            "Facultatif. Téléversez le programme depuis votre ordinateur (PDF ou tableur). Il apparaîtra en téléchargement sur la fiche, sous les formations liées - c'est le document que l'entreprise cliente présente pour faire valoir la formation auprès du fonds de formation. Sans fichier, aucun bloc n'est affiché.",
        }),
        prix: fields.number({
          label: "Tarif HT (TND)",
          description:
            "Laisser vide pour ne pas afficher de prix - c'est le choix actuel. Renseigner cette valeur suffit à l'afficher sur la fiche.",
        }),
        ordre: fields.integer({
          label: "Ordre d'affichage",
          defaultValue: 100,
        }),
        seo,
      },
    }),

    /**
     * Planificateur de sessions.
     *
     * C'est ce qui déclenche l'inscription en ligne : tant qu'aucune session
     * ouverte n'existe pour une formation, sa fiche propose « Demander cette
     * formation » (intra ou sur mesure). Dès qu'une session est publiée ici,
     * un bouton « S'inscrire » et le tableau des dates apparaissent.
     *
     * Rien d'autre à faire côté technique : créer la session suffit.
     */
    sessions: collection({
      label: "Sessions planifiées",
      slugField: "reference",
      path: "content/sessions/*",
      format: { data: "json" },
      columns: ["reference", "dateDebut", "statut"],
      entryLayout: "form",
      schema: {
        reference: fields.slug({
          name: {
            label: "Référence",
            description: "Ex. « ISO 9001 - mars 2026 ». Sert de repère interne.",
          },
          slug: { label: "Identifiant" },
        }),
        formation: fields.relationship({
          label: "Formation",
          collection: "formations",
          description: "La formation concernée par cette session.",
          validation: { isRequired: true },
        }),
        dateDebut: fields.date({
          label: "Date de début",
          validation: { isRequired: true },
        }),
        dateFin: fields.date({ label: "Date de fin" }),
        lieu: fields.text({
          label: "Lieu",
          description: "Ex. « Tunis » ou « Classe virtuelle ».",
        }),
        modalite: fields.select({
          label: "Modalité",
          options: [
            { label: "Inter-entreprises (présentiel)", value: "inter" },
            { label: "Classe virtuelle", value: "distanciel" },
          ],
          defaultValue: "inter",
        }),
        placesTotal: fields.integer({
          label: "Nombre de places",
          defaultValue: 12,
        }),
        placesRestantes: fields.integer({
          label: "Places restantes",
          description: "Mettre à 0 pour afficher « complet ».",
          defaultValue: 12,
        }),
        statut: fields.select({
          label: "Statut",
          options: [
            { label: "Ouverte aux inscriptions", value: "ouverte" },
            { label: "Session confirmée", value: "confirmee" },
            { label: "Complète", value: "complete" },
            { label: "Annulée", value: "annulee" },
          ],
          defaultValue: "ouverte",
        }),
        prix: fields.number({
          label: "Tarif HT (TND)",
          description: "Laisser vide pour ne pas afficher de prix.",
        }),
      },
    }),

    /**
     * Guides de fond, distincts des actualités : contenu evergreen, long,
     * qui se fait citer et lier. C'est le pilier SEO du plan (doc 07 §2.3) - * les actualités, elles, se périment.
     */
    ressources: collection({
      label: "Ressources",
      slugField: "titre",
      path: "content/ressources/*",
      format: { contentField: "corps" },
      columns: ["titre", "type"],
      schema: {
        titre: fields.slug({
          name: { label: "Titre" },
          slug: { label: "Adresse de la page" },
        }),
        type: fields.select({
          label: "Type",
          options: [
            { label: "Guide complet", value: "guide" },
            { label: "Dossier", value: "dossier" },
            { label: "Fiche pratique", value: "fiche" },
          ],
          defaultValue: "guide",
        }),
        chapo: fields.text({
          label: "Chapô",
          description: "Deux à trois phrases. Affiché dans la liste et sous le titre.",
          multiline: true,
        }),
        dateMaj: fields.date({
          label: "Dernière mise à jour",
          defaultValue: { kind: "today" },
        }),
        tempsLecture: fields.integer({
          label: "Temps de lecture (minutes)",
          defaultValue: 8,
        }),
        normesLiees: fields.array(fields.text({ label: "Identifiant de norme" }), {
          label: "Normes concernées",
          description: "Identifiants (slugs) des pages normes à relier.",
          itemLabel: (p) => p.value || "Norme",
        }),
        image: fields.image({
          label: "Illustration",
          directory: "public/photos/ressources",
          publicPath: "/photos/ressources/",
          description:
            "Facultative, affichée à droite du texte dans la liste. Format paysage. Sans image, la carte occupe toute la largeur comme aujourd'hui.",
        }),
        corps: fields.mdx({ label: "Contenu" }),
        aLaUne: fields.checkbox({
          label: "Mettre en avant",
          description: "Affiche la ressource en tête du hub.",
          defaultValue: false,
        }),
        seo,
      },
    }),

    articles: collection({
      label: "Actualités",
      slugField: "titre",
      path: "content/articles/*",
      format: { contentField: "corps" },
      columns: ["titre", "date"],
      schema: {
        titre: fields.slug({ name: { label: "Titre" } }),
        date: fields.date({
          label: "Date de publication",
          defaultValue: { kind: "today" },
        }),
        chapo: fields.text({
          label: "Chapô",
          description: "Résumé affiché dans la liste des actualités.",
          multiline: true,
        }),
        categorie: fields.select({
          label: "Catégorie",
          options: [
            { label: "Veille normative", value: "veille" },
            { label: "Vie du cabinet", value: "cabinet" },
            { label: "Formation", value: "formation" },
            { label: "Certification client", value: "certification" },
          ],
          defaultValue: "veille",
        }),
        corps: fields.mdx({ label: "Contenu" }),
        seo,
      },
    }),

    /**
     * Équipe et partenaires, dans une seule collection.
     *
     * Deux collections séparées auraient dupliqué un schéma identique et obligé
     * à déplacer une fiche d'un dossier à l'autre le jour où un partenaire
     * rejoint le cabinet. Un champ « groupe » suffit à les répartir.
     */
    personnes: collection({
      label: "Équipe & partenaires",
      slugField: "nom",
      path: "content/personnes/*",
      format: { data: "json" },
      columns: ["nom", "groupe", "role"],
      entryLayout: "form",
      schema: {
        nom: fields.slug({
          name: { label: "Nom et prénom", description: "Ex. « Sami Dougaz »." },
        }),
        groupe: fields.select({
          label: "Rattachement",
          options: [
            { label: "Notre équipe", value: "equipe" },
            { label: "Nos partenaires", value: "partenaire" },
          ],
          defaultValue: "equipe",
        }),
        role: fields.text({
          label: "Fonction",
          description: "Ex. « Fondateur, auditeur et formateur ».",
        }),
        lieu: fields.text({
          label: "Ville",
          description: "Affichée après la fonction. Facultatif.",
        }),
        bio: fields.text({
          label: "Présentation",
          description: "Deux à trois phrases. C'est ce qui donne envie d'écrire.",
          multiline: true,
        }),
        photo: fields.image({
          label: "Portrait",
          directory: "public/photos/personnes",
          publicPath: "/photos/personnes/",
          description:
            "Cadrage serré sur le visage : l'image est affichée en rond. Sans photo, les initiales s'affichent.",
        }),
        email: fields.text({
          label: "Email",
          description: "Facultatif. Affiché comme lien de contact.",
        }),
        linkedin: fields.url({
          label: "Profil LinkedIn",
          description: "Facultatif. Adresse complète.",
        }),
        accreditations: fields.array(fields.text({ label: "Accréditation" }), {
          label: "Accréditations",
          description:
            "Affichées avec une coche. Ex. « Auditeur et consultant certifié ». N'inscrivez qu'une accréditation réellement détenue et vérifiable : c'est un engagement public du cabinet.",
          itemLabel: (p) => p.value || "Accréditation",
        }),
        /**
         * Garde une fiche en réserve sans la supprimer. Les deux fiches
         * partenaires livrées en exemple sont cochées : elles ne s'affichent
         * nulle part tant que de vrais noms n'ont pas remplacé « Prénom Nom ».
         */
        brouillon: fields.checkbox({
          label: "Brouillon",
          description:
            "Coché, cette personne n'apparaît pas sur le site. Décochez quand la fiche est complète.",
          defaultValue: false,
        }),
        ordre: fields.integer({ label: "Ordre d'affichage", defaultValue: 100 }),
      },
    }),
  },

  singletons: {
    parametres: singleton({
      label: "Chiffres clés & coordonnées",
      path: "content/parametres",
      format: { data: "json" },
      schema: {
        anneeCreation: fields.text({ label: "Année de création", defaultValue: "2009" }),
        nbClients: fields.text({
          label: "Organisations accompagnées",
          defaultValue: "100+",
        }),
        nbCertifications: fields.text({
          label: "Certifications obtenues",
          description: "À renseigner - chiffre manquant. Laisser vide masque le compteur.",
        }),
        nbPersonnesFormees: fields.text({
          label: "Personnes formées",
          description: "À renseigner - chiffre manquant. Laisser vide masque le compteur.",
        }),
        telephone: fields.text({ label: "Téléphone", defaultValue: "+216 28 701 729" }),
        email: fields.text({ label: "Email" }),
        adresse: fields.text({ label: "Adresse", multiline: true }),

        // Sélection ordonnée plutôt qu'une case à cocher par formation : le
        // carrousel a un ordre de passage, et une case ne le porte pas. Vider
        // la liste fait retomber l'accueil sur les premières du catalogue.
        carrousel: fields.array(
          fields.relationship({
            label: "Formation",
            collection: "formations",
          }),
          {
            label: "Carrousel d'accueil",
            description:
              "Formations défilant sur la page d'accueil, dans cet ordre. Cinq est le bon compte : au-delà, les dernières ne sont jamais vues.",
            itemLabel: (p) => p.value ?? "Formation",
            validation: { length: { max: 6 } },
          },
        ),

        /**
         * Le film est désormais hébergé par le site lui-même, dans
         * `public/films/`. Ce champ remplace l'ancien identifiant YouTube, qui
         * pointait vers le film d'une autre organisation.
         *
         * Changer de film reste une opération de développeur : un fichier de
         * dix mégaoctets n'a pas sa place dans une interface d'édition, où
         * chaque version téléversée resterait dans l'historique à jamais.
         */
        videoAffichee: fields.checkbox({
          label: "Afficher le film de présentation",
          description:
            "Décoché, le bloc vidéo disparaît de l'accueil et de la page du cabinet.",
          defaultValue: true,
        }),
        videoTitre: fields.text({
          label: "Vidéo - titre affiché",
          defaultValue: "Découvrir le cabinet en une minute",
        }),
      },
    }),
  },
});
