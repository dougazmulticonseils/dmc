/**
 * Génère les 9 fiches normes dans content/normes/.
 * Un seul usage :  node scripts/seed-normes.mjs
 *
 * La liste reprend exactement les normes du catalogue de formations (décision client
 * du 06/08/2026). Le texte est volontairement minimal mais réel et publiable : il tient
 * debout devant le client. Ce qui dépend de DMC — durée, coût, financements — reste vide
 * et ne s'affiche pas tant que Sami ne l'a pas renseigné dans le CMS.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.cwd(), "content", "normes");
fs.mkdirSync(OUT, { recursive: true });

/** Méthode DMC — identique quel que soit le référentiel. */
const DEMARCHE = [
  {
    etape: "Diagnostic initial",
    description:
      "État des lieux de l'existant et analyse d'écart avec les exigences de la norme. C'est à l'issue de cette étape que nous vous donnons une échéance ferme.",
    duree: "",
  },
  {
    etape: "Plan de mise en conformité",
    description:
      "Feuille de route : chantiers, responsables, jalons et charge interne à prévoir, validés avec la direction.",
    duree: "",
  },
  {
    etape: "Mise en œuvre accompagnée",
    description:
      "Construction du système avec vos équipes — documentation, processus, indicateurs, formation des acteurs. Nous travaillons avec vos équipes plutôt qu'à leur place, pour que le système reste vivant après la certification.",
    duree: "",
  },
  {
    etape: "Audit à blanc",
    description:
      "Audit complet dans les conditions réelles de l'audit de certification, suivi d'un plan d'actions correctives priorisé.",
    duree: "",
  },
  {
    etape: "Audit de certification",
    description:
      "Assistance pendant l'audit de l'organisme certificateur et traitement des écarts éventuels jusqu'à l'obtention du certificat.",
    duree: "",
  },
];

const FAQ_CHARGE = {
  question: "Quelle charge de travail pour nos équipes ?",
  reponse:
    "Un référent interne est indispensable : c'est lui qui portera le système une fois la certification obtenue. La charge se concentre sur la phase de mise en œuvre. Nous produisons les livrables avec vos équipes, pas à leur place.",
};

const faqDuree = (code) => ({
  question: `Combien de temps faut-il pour obtenir la certification ${code} ?`,
  reponse:
    "Le délai dépend de trois facteurs : la taille et la complexité de votre organisation, la maturité de vos pratiques actuelles, et la disponibilité de vos équipes pendant le projet. Le diagnostic initial permet de vous donner une échéance ferme dès les premières semaines.",
});

const NORMES = [
  {
    slug: "iso-9001",
    code: "ISO 9001",
    intitule: "Management de la qualité",
    resume:
      "La norme de référence du management de la qualité, exigée par un nombre croissant de donneurs d'ordre.",
    accroche:
      "Un client, un appel d'offres ou un donneur d'ordre exige votre certification ISO 9001 ? Nous accompagnons les organisations tunisiennes du diagnostic initial jusqu'à l'audit de certification : cartographie des processus, maîtrise des risques, documentation utile et préparation des équipes.",
    definition:
      "L'ISO 9001 définit les exigences d'un système de management de la qualité. Elle repose sur l'approche processus, la prise en compte des risques et l'amélioration continue. C'est la norme de management la plus répandue au monde et, dans la pratique, la porte d'entrée vers les autres référentiels.",
    pourQui:
      "Toute organisation, quels que soient sa taille et son secteur. En Tunisie, la demande vient le plus souvent d'un donneur d'ordre, d'un appel d'offres public, ou d'un client à l'export qui impose la certification à ses fournisseurs.",
    secteurs: ["Industrie", "Services", "BTP", "Distribution"],
    benefices: [
      "Répondre aux appels d'offres et aux exigences des donneurs d'ordre qui imposent la certification",
      "Clarifier les responsabilités et réduire les erreurs récurrentes par la maîtrise des processus",
      "Disposer d'indicateurs de pilotage partagés entre la direction et les équipes",
    ],
    faqSpecifique: {
      question: "Devons-nous tout documenter ?",
      reponse:
        "Non. L'ISO 9001 n'impose plus de procédure documentée pour chaque processus. Nous limitons la documentation à ce qui est exigé et à ce qui vous sert réellement : un système trop lourd n'est pas tenu et se retourne contre vous dès le premier audit de suivi.",
    },
    formations: [
      "iso-9001-mise-en-oeuvre",
      "nouveautes-iso-9001-2026",
      "auditeur-interne-iso-19011",
    ],
    ordre: 10,
  },
  {
    slug: "iso-14001",
    code: "ISO 14001",
    intitule: "Management environnemental",
    resume:
      "Maîtriser ses impacts environnementaux et sa conformité réglementaire, et pouvoir le prouver.",
    accroche:
      "La certification ISO 14001 démontre que votre organisation maîtrise ses impacts environnementaux et ses obligations réglementaires. Nous vous accompagnons de l'analyse environnementale jusqu'à l'audit de certification, en intégrant les exigences de la réglementation tunisienne.",
    definition:
      "L'ISO 14001 définit les exigences d'un système de management environnemental. Elle repose sur l'identification des aspects et impacts environnementaux, la maîtrise des obligations de conformité et l'amélioration continue de la performance environnementale.",
    pourQui:
      "Les organisations dont l'activité a un impact environnemental significatif, celles soumises à autorisation d'exploitation, et celles dont les clients européens exigent une démarche environnementale formalisée.",
    secteurs: ["Industrie", "Chimie", "Agroalimentaire", "BTP"],
    benefices: [
      "Sécuriser sa conformité réglementaire et réduire le risque de sanction",
      "Répondre aux exigences environnementales des donneurs d'ordre européens",
      "Réduire les consommations et les coûts de traitement des déchets",
    ],
    faqSpecifique: {
      question: "Quelle différence entre ISO 14001 et une étude d'impact ?",
      reponse:
        "Une étude d'impact est un document ponctuel exigé pour autoriser un projet. L'ISO 14001 est un système de management permanent : elle organise la maîtrise continue de vos impacts et de votre conformité, bien au-delà d'une autorisation.",
    },
    formations: [
      "iso-14001-mise-en-oeuvre",
      "nouveautes-iso-14001-2026",
      "auditeur-interne-iso-19011",
    ],
    ordre: 20,
  },
  {
    slug: "iso-45001",
    code: "ISO 45001",
    intitule: "Santé et sécurité au travail",
    resume:
      "Réduire les risques professionnels et structurer la participation réelle des travailleurs.",
    accroche:
      "L'ISO 45001 structure la prévention des risques professionnels et engage la direction sur des résultats mesurables. Nous accompagnons l'identification des dangers, l'évaluation des risques et la mise en place d'un système qui tient au-delà de l'audit.",
    definition:
      "L'ISO 45001 définit les exigences d'un système de management de la santé et de la sécurité au travail. Sa particularité tient à l'exigence de consultation et de participation effective des travailleurs, qui va au-delà d'une simple information.",
    pourQui:
      "Les organisations exposées à des risques professionnels significatifs, celles dont les donneurs d'ordre auditent les conditions de travail, et celles qui souhaitent réduire un taux d'accidents ou de sinistralité.",
    secteurs: ["Industrie", "BTP", "Logistique", "Énergie"],
    benefices: [
      "Réduire les accidents du travail et leurs coûts directs et indirects",
      "Répondre aux audits sociaux et aux exigences des donneurs d'ordre",
      "Sécuriser la conformité aux obligations réglementaires en santé et sécurité",
    ],
    faqSpecifique: {
      question: "En quoi l'ISO 45001 diffère-t-elle d'un plan de prévention classique ?",
      reponse:
        "Un plan de prévention traite un chantier ou une opération. L'ISO 45001 organise la prévention de manière permanente, l'articule avec la stratégie de l'entreprise et impose une participation formalisée des travailleurs à l'identification des risques.",
    },
    formations: ["iso-45001-mise-en-oeuvre", "auditeur-interne-qse"],
    ordre: 30,
  },
  {
    slug: "iso-22000",
    code: "ISO 22000",
    intitule: "Sécurité des denrées alimentaires",
    resume:
      "Sécuriser toute la chaîne alimentaire, du plan HACCP jusqu'à la traçabilité et au rappel.",
    accroche:
      "L'ISO 22000 est le référentiel international de la sécurité des denrées alimentaires. Nous accompagnons la construction du plan HACCP, la mise en place des programmes prérequis et la traçabilité, jusqu'à la certification — y compris vers les référentiels privés type FSSC 22000.",
    definition:
      "L'ISO 22000 combine les principes du HACCP, les programmes prérequis et la structure d'un système de management. Elle couvre toute la chaîne alimentaire, de la production primaire à la distribution, en passant par l'emballage et le transport.",
    pourQui:
      "Les entreprises agroalimentaires, leurs fournisseurs d'emballage et de transport, et la restauration collective. En Tunisie, l'exigence vient très souvent d'un acheteur européen ou d'une chaîne de distribution.",
    secteurs: [
      "Agroalimentaire",
      "Restauration collective",
      "Emballage",
      "Transport frigorifique",
    ],
    benefices: [
      "Accéder aux marchés d'export et aux enseignes qui exigent une certification sécurité alimentaire",
      "Réduire le risque sanitaire et le coût des non-conformités",
      "Disposer d'une traçabilité opérationnelle en cas de retrait ou de rappel",
    ],
    faqSpecifique: {
      question: "Faut-il choisir entre ISO 22000 et FSSC 22000 ?",
      reponse:
        "FSSC 22000 s'appuie sur l'ISO 22000 et y ajoute des exigences sectorielles reconnues par la GFSI. Le choix dépend de ce qu'exigent vos clients. Le travail de fond étant commun, la démarche ISO 22000 ne se perd pas si vous visez FSSC ensuite.",
    },
    formations: ["iso-22000-mise-en-oeuvre", "auditeur-interne-iso-19011"],
    ordre: 40,
  },
  {
    slug: "iso-50001",
    code: "ISO 50001",
    intitule: "Management de l'énergie",
    resume:
      "Piloter la performance énergétique par les données et réduire durablement la facture.",
    accroche:
      "L'ISO 50001 transforme la maîtrise de l'énergie en démarche mesurable. Nous accompagnons la revue énergétique, la construction d'indicateurs exploitables et le plan d'actions, jusqu'à la certification.",
    definition:
      "L'ISO 50001 définit les exigences d'un système de management de l'énergie. Elle repose sur la revue énergétique, l'identification des usages énergétiques significatifs et le pilotage par indicateurs de performance énergétique rapportés à une situation de référence.",
    pourQui:
      "Les organisations dont la facture énergétique pèse sur la compétitivité : industrie de process, utilités, transport, grands bâtiments tertiaires.",
    secteurs: ["Industrie", "Tertiaire", "Énergie", "Transport"],
    benefices: [
      "Réduire la facture énergétique sur des bases mesurées et non estimées",
      "Objectiver les investissements de performance énergétique",
      "Répondre aux exigences énergétiques des donneurs d'ordre et des financeurs",
    ],
    faqSpecifique: {
      question: "Quelle différence avec un audit énergétique ?",
      reponse:
        "Un audit énergétique est une photographie à un instant donné, assortie de recommandations. L'ISO 50001 installe un pilotage permanent : mesure, indicateurs, plan d'actions et vérification des gains dans la durée.",
    },
    formations: ["iso-50001-mise-en-oeuvre"],
    ordre: 50,
  },
  {
    slug: "iso-22716",
    code: "ISO 22716",
    intitule: "Bonnes pratiques de fabrication cosmétiques",
    resume:
      "Les BPF cosmétiques, exigées par les marchés d'export et les donneurs d'ordre européens.",
    accroche:
      "L'ISO 22716 définit les bonnes pratiques de fabrication des produits cosmétiques. Elle conditionne l'accès aux marchés d'export et la crédibilité auprès des donneurs d'ordre. Nous accompagnons l'organisation des locaux et des flux, la documentation de lot et le contrôle qualité jusqu'à la certification.",
    definition:
      "L'ISO 22716 décrit les bonnes pratiques de fabrication, de contrôle, de stockage et d'expédition des produits cosmétiques. Elle couvre le personnel, les locaux, les équipements, la production, le contrôle qualité, la sous-traitance et la gestion des réclamations.",
    pourQui:
      "Les fabricants de cosmétiques et leurs sous-traitants, notamment ceux qui exportent vers l'Union européenne, où le respect des BPF est attendu, ainsi que les façonniers travaillant pour des marques internationales.",
    secteurs: ["Cosmétique", "Sous-traitance cosmétique", "Parapharmacie"],
    benefices: [
      "Accéder aux marchés d'export qui attendent le respect des BPF cosmétiques",
      "Sécuriser la qualité de fabrication et la traçabilité des lots",
      "Répondre aux audits des donneurs d'ordre et des marques",
    ],
    faqSpecifique: {
      question: "Existe-t-il des programmes d'appui à cette certification en Tunisie ?",
      reponse:
        "Des programmes de coopération accompagnent régulièrement les entreprises cosmétiques tunisiennes vers la certification. Les dispositifs et leurs conditions évoluent : contactez-nous pour faire le point sur ce qui est ouvert au moment de votre projet.",
    },
    formations: ["iso-22716-bpf-cosmetiques", "auditeur-interne-par-norme"],
    phare: true,
    ordre: 60,
  },
  {
    slug: "iso-18295",
    code: "ISO 18295",
    intitule: "Centres de contact clients",
    resume:
      "Structurer la relation client comme un système de management, engagements de service à l'appui.",
    accroche:
      "L'ISO 18295 est le référentiel international des centres de contact clients. Elle formalise les engagements de service, la mesure de la satisfaction et le traitement des réclamations. Nous accompagnons les centres internes comme externalisés jusqu'à la certification.",
    definition:
      "L'ISO 18295 se compose de deux parties : la partie 1 fixe les exigences applicables au centre de contact lui-même, la partie 2 celles applicables au donneur d'ordre qui lui confie sa relation client. Elle couvre la stratégie, les compétences, les processus, l'infrastructure et l'écoute client.",
    pourQui:
      "Les centres de contact internes ou externalisés, et les entreprises qui confient leur relation client à un prestataire. La Tunisie accueille un secteur offshore francophone important, particulièrement concerné.",
    secteurs: ["Centres d'appels", "Offshore", "Banque et assurance", "Télécoms"],
    benefices: [
      "Se différencier dans les appels d'offres des donneurs d'ordre européens",
      "Fiabiliser les engagements de service et leur mesure",
      "Structurer le traitement des réclamations et l'écoute client",
    ],
    faqSpecifique: {
      question: "Faut-il certifier la partie 1, la partie 2, ou les deux ?",
      reponse:
        "La partie 1 concerne l'exploitant du centre de contact : c'est elle que vise un prestataire. La partie 2 s'adresse au donneur d'ordre qui externalise. Vous ne certifiez que la partie correspondant à votre rôle.",
    },
    formations: ["iso-18295-relation-client", "auditeur-interne-par-norme"],
    phare: true,
    ordre: 70,
  },
  {
    slug: "iso-37001",
    code: "ISO 37001",
    intitule: "Management anti-corruption",
    resume:
      "Le dispositif attendu par les marchés publics, les bailleurs de fonds et les donneurs d'ordre internationaux.",
    accroche:
      "L'ISO 37001 structure un dispositif de prévention de la corruption vérifiable par un tiers. Elle est de plus en plus attendue dans les marchés publics, les projets financés par des bailleurs et les relations avec des donneurs d'ordre internationaux.",
    definition:
      "L'ISO 37001 définit les exigences d'un système de management anti-corruption : évaluation des risques, politique et gouvernance, diligence raisonnable sur les tiers, contrôles financiers et non financiers, dispositif d'alerte et traitement des signalements.",
    pourQui:
      "Les entreprises candidates à des marchés publics, celles intervenant sur des projets financés par des bailleurs internationaux, et celles dont les partenaires étrangers imposent un dispositif de conformité.",
    secteurs: ["Marchés publics", "BTP", "Projets bailleurs", "Import-export"],
    benefices: [
      "Répondre aux exigences de conformité des marchés publics et des bailleurs de fonds",
      "Démontrer sa bonne foi en cas de contrôle ou de mise en cause",
      "Encadrer les relations avec les intermédiaires et les partenaires commerciaux",
    ],
    faqSpecifique: {
      question: "La certification garantit-elle qu'aucune corruption ne surviendra ?",
      reponse:
        "Non, et la norme le dit explicitement. Elle atteste que l'organisation a mis en place un dispositif raisonnable de prévention, de détection et de traitement. C'est précisément cette démonstration qu'attendent les donneurs d'ordre et les bailleurs.",
    },
    formations: ["iso-37001-anti-corruption", "auditeur-interne-par-norme"],
    phare: true,
    ordre: 80,
  },
  {
    slug: "rse",
    code: "ISO 26000",
    intitule: "Responsabilité sociétale (RSE)",
    resume:
      "Structurer sa démarche RSE et la faire évaluer. Norme de lignes directrices : elle s'évalue, elle ne se certifie pas.",
    accroche:
      "L'ISO 26000 donne le cadre international de la responsabilité sociétale. Nous accompagnons la structuration de votre démarche RSE, du dialogue avec les parties prenantes au plan d'actions, et la préparation à une évaluation par un tiers.",
    definition:
      "L'ISO 26000 est une norme de lignes directrices, et non une norme d'exigences : elle ne donne pas lieu à certification. Elle s'articule autour de sept questions centrales — gouvernance, droits de l'Homme, relations et conditions de travail, environnement, loyauté des pratiques, consommateurs, communautés. La démarche se fait évaluer par des dispositifs dédiés.",
    pourQui:
      "Les organisations dont les clients, investisseurs ou donneurs d'ordre demandent une démarche RSE formalisée, et celles qui veulent structurer des actions déjà engagées mais dispersées.",
    secteurs: ["Tous secteurs", "Industrie exportatrice", "Services"],
    benefices: [
      "Répondre aux questionnaires RSE des donneurs d'ordre et des acheteurs",
      "Structurer et rendre lisibles des actions déjà engagées",
      "Préparer une évaluation par un tiers sur des bases solides",
    ],
    faqSpecifique: {
      question: "Peut-on être « certifié ISO 26000 » ?",
      reponse:
        "Non. L'ISO 26000 est une norme de lignes directrices : aucun organisme ne peut délivrer de certificat ISO 26000. Une démarche peut en revanche être évaluée et notée par des dispositifs reconnus. Méfiez-vous des offres qui promettent une certification ISO 26000.",
    },
    formations: ["iso-26000-rse"],
    ordre: 90,
  },
];

for (const n of NORMES) {
  const entry = {
    code: n.code,
    intitule: n.intitule,
    titre:
      n.slug === "rse"
        ? "Démarche RSE et ISO 26000 en Tunisie : accompagnement"
        : `Certification ${n.code} en Tunisie : accompagnement`,
    accroche: n.accroche,
    resume: n.resume,
    definition: n.definition,
    pourQui: n.pourQui,
    secteurs: n.secteurs,
    benefices: n.benefices,
    demarche: DEMARCHE,
    // Champs propres à DMC — laissés vides, masqués tant que Sami ne les renseigne pas
    dureeIndicative: "",
    coutIndicatif: "",
    financements: "",
    faq: [faqDuree(n.code), FAQ_CHARGE, n.faqSpecifique],
    formationsLiees: n.formations,
    phare: Boolean(n.phare),
    brouillon: false,
    ordre: n.ordre,
    seo: {
      metaTitle:
        n.slug === "rse"
          ? "Démarche RSE et ISO 26000 en Tunisie | DMC"
          : `Certification ${n.code} en Tunisie — accompagnement | DMC`,
      // ≤ 155 caractères visés (le schéma refuse au-delà de 170)
      metaDescription: `Accompagnement à ${
        n.slug === "rse" ? "la démarche RSE" : `la certification ${n.code}`
      } en Tunisie : démarche, durée, formations associées. Cabinet dirigé par un auditeur certifié AFAQ AFNOR.`,
    },
  };
  fs.writeFileSync(
    path.join(OUT, `${n.slug}.json`),
    JSON.stringify(entry, null, 2) + "\n",
    "utf8",
  );
  console.log(`  ${n.slug}.json  (${n.code})`);
}

console.log(`\n${NORMES.length} fiches normes créées.`);
