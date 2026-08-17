/**
 * Les quatre piliers de services.
 *
 * Contenu géré en code et non dans le CMS : le périmètre d'édition confié au
 * client (Q36) se limite aux formations et aux actualités. Ces pages bougent
 * rarement et structurent l'architecture SEO.
 */

export interface Service {
  slug: string;
  titre: string;
  titreCourt: string;
  resume: string;
  accroche: string;
  prestations: { titre: string; detail: string }[];
  pourQui: string[];
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "conseil-accompagnement",
    titreCourt: "Conseil & accompagnement",
    titre: "Accompagnement à la certification en Tunisie",
    resume:
      "Du diagnostic initial jusqu'à l'obtention du certificat, avec vos équipes.",
    accroche:
      "Nous construisons votre système de management avec vos équipes, pas à leur place. C'est la condition pour qu'il reste vivant après l'audit de certification - et pas seulement le jour de l'audit.",
    prestations: [
      {
        titre: "Diagnostic et analyse d'écart",
        detail:
          "État des lieux de l'existant face aux exigences de la norme visée. C'est à l'issue de cette étape que nous donnons une échéance ferme.",
      },
      {
        titre: "Construction du système",
        detail:
          "Cartographie des processus, documentation strictement utile, indicateurs de pilotage, maîtrise des risques.",
      },
      {
        titre: "Formation des acteurs",
        detail:
          "Les pilotes de processus et le référent qualité doivent pouvoir tenir le système seuls après notre départ.",
      },
      {
        titre: "Préparation à l'audit de certification",
        detail:
          "Audit à blanc dans les conditions réelles, plan d'actions correctives priorisé, assistance le jour de l'audit.",
      },
    ],
    pourQui: [
      "Organisations dont un donneur d'ordre exige la certification",
      "Entreprises candidates à des appels d'offres publics",
      "Exportateurs soumis aux exigences de leurs clients européens",
      "Organisations déjà certifiées qui étendent leur périmètre",
    ],
    metaTitle: "Accompagnement à la certification ISO en Tunisie | DMC",
    metaDescription:
      "Accompagnement à la certification ISO en Tunisie : diagnostic, construction du système, audit à blanc, assistance à l'audit. Cabinet accrédité depuis 2009.",
  },
  {
    slug: "audit",
    titreCourt: "Audit & évaluation",
    titre: "Audit et évaluation des systèmes de management",
    resume:
      "Audits à blanc, audits internes externalisés et audits de fournisseurs.",
    accroche:
      "Un audit n'a de valeur que si les écarts sont formulés de façon exploitable. Nous rendons des constats sur lesquels vos équipes peuvent agir, pas une liste de reproches.",
    prestations: [
      {
        titre: "Audit à blanc",
        detail:
          "Audit complet dans les conditions réelles de l'audit de certification, avant le passage de l'organisme certificateur.",
      },
      {
        titre: "Audit interne externalisé",
        detail:
          "L'exigence d'audit interne est tenue par un auditeur accrédité et indépendant, sans mobiliser vos ressources.",
      },
      {
        titre: "Audit de fournisseurs",
        detail:
          "Évaluation de vos sous-traitants et fournisseurs sur les exigences que vous leur imposez.",
      },
      {
        titre: "Diagnostic de conformité",
        detail:
          "Évaluation ponctuelle de l'écart entre vos pratiques et un référentiel, sans démarche de certification engagée.",
      },
    ],
    pourQui: [
      "Organisations certifiées devant réaliser leur programme d'audit interne",
      "Entreprises préparant un audit de certification ou de renouvellement",
      "Donneurs d'ordre évaluant leur chaîne de sous-traitance",
    ],
    metaTitle: "Audit à blanc et audit interne ISO en Tunisie | DMC",
    metaDescription:
      "Audits à blanc, audits internes externalisés et audits fournisseurs par un auditeur certifié AFAQ AFNOR. Constats exploitables, pas une liste de reproches.",
  },
  {
    slug: "formation",
    titreCourt: "Formation",
    titre: "Formation aux normes et systèmes de management",
    resume:
      "Un catalogue complet, en inter-entreprises, en intra ou sur mesure.",
    accroche:
      "Nos formations sont animées par un consultant-formateur certifié AFAQ AFNOR, qui audite les mêmes systèmes le reste de l'année. Les cas pratiques viennent du terrain, pas d'un manuel.",
    prestations: [
      {
        titre: "Comprendre et mettre en œuvre une norme",
        detail:
          "Une formation par référentiel : exigences, méthode de mise en œuvre, feuille de route vers la certification.",
      },
      {
        titre: "Devenir auditeur interne",
        detail:
          "Méthode ISO 19011, conduite d'entretien, formulation des écarts, rapport. Avec mises en situation.",
      },
      {
        titre: "Transitions de version",
        detail:
          "Les évolutions d'une révision et leur impact concret sur un système déjà en place.",
      },
      {
        titre: "Outils et méthodes",
        detail:
          "Résolution de problèmes en groupe, analyse causale, animation d'un groupe de travail.",
      },
    ],
    pourQui: [
      "Responsables qualité, QHSE et environnement",
      "Futurs auditeurs internes",
      "Pilotes de processus et encadrement",
      "Directions engageant une démarche de certification",
    ],
    metaTitle: "Formations ISO et QHSE en Tunisie | DMC",
    metaDescription:
      "Formations aux normes ISO en Tunisie : mise en œuvre, auditeur interne, transitions de version, outils qualité. Inter-entreprises, intra ou sur mesure.",
  },
  {
    slug: "veille-normative",
    titreCourt: "Veille normative",
    titre: "Veille normative et transitions de version",
    resume:
      "Anticiper les révisions plutôt que les subir à trois mois de l'audit.",
    accroche:
      "Une norme révisée laisse une période de transition, mais l'expérience montre que les organisations s'y mettent trop tard. Nous suivons les évolutions et prévenons celles qui vous concernent.",
    prestations: [
      {
        titre: "Suivi des révisions",
        detail:
          "Nous suivons les évolutions des référentiels que vous appliquez et vous alertons quand une révision vous concerne.",
      },
      {
        titre: "Analyse d'impact",
        detail:
          "Ce qui change concrètement pour votre système : documentation, processus, indicateurs.",
      },
      {
        titre: "Plan de transition",
        detail:
          "Diagnostic d'écart avec la nouvelle version, planning et charge interne à prévoir.",
      },
      {
        titre: "Formation aux nouveautés",
        detail:
          "Une journée pour que vos équipes comprennent ce que les auditeurs vont regarder.",
      },
    ],
    pourQui: [
      "Organisations certifiées ISO 9001 ou ISO 14001, concernées par les révisions 2026",
      "Entreprises multi-certifiées suivant plusieurs référentiels",
      "Responsables qualité sans ressource dédiée à la veille",
    ],
    metaTitle: "Veille normative et transition ISO en Tunisie | DMC",
    metaDescription:
      "Veille sur les révisions de normes et accompagnement des transitions de version : analyse d'impact, plan de transition, formation aux nouveautés.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
