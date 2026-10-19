/**
 * Clients et partenaires du cabinet.
 *
 * Extrait de « Clients_DMC_Logos.docx », fourni par le cabinet le 19/10/2026.
 * Les autorisations d’usage sont détenues par DMC dans un document distinct,
 * confirmé par le client à cette date : aucun logo ne figure ici sans qu’il
 * provienne de ce fichier.
 *
 * ⚠️ Quatre logos affichés jusque-là - Poulina, DRÄXLMAIER, AE Solar et
 * Barista’s - n’apparaissent PAS dans ce document. Ils en ont été retirés
 * faute de pouvoir les rattacher à la même autorisation. Leurs fichiers
 * restent dans public/clients/ : les rétablir est une ligne à ajouter ici.
 *
 * ⚠️ Aucun de ces fichiers n’a de fond transparent. Ils s’affichent donc sur
 * carte blanche, jamais sur un aplat teinté - sinon ce sont des rectangles
 * blancs qui défilent.
 */

export interface Reference {
  nom: string;
  logo: string;
  /** Renseigné pour les seules références mises en avant. */
  secteur?: string;
}

/**
 * AFNOR est un partenaire, pas un client - décision du cabinet du 19/10/2026.
 * Le document regroupe six entités (Internationale, Certification, Compétences,
 * Maroc, Océan Indien, Afrique de l’Ouest) sous un même logo de groupe.
 */
export const PARTENAIRES: Reference[] = [
  { nom: "AFNOR", logo: "/clients/logos/afnor--img01.png", secteur: "Certification et normalisation" },
  { nom: "AFNOR Afrique de l’Ouest", logo: "/clients/logos/afnor-afrique-de-l-ouest--img02.png" },
];

/** Mises en avant : neuf secteurs distincts, pour montrer l’étendue du portefeuille. */
export const CLIENTS_VEDETTES: Reference[] = [
  { nom: "Agrimed", logo: "/clients/logos/agrimed--img70.png", secteur: "Agroalimentaire" },
  { nom: "BIAT", logo: "/clients/logos/biat--img72.png", secteur: "Banque" },
  { nom: "CITET", logo: "/clients/logos/citet--img79.png", secteur: "Environnement" },
  { nom: "Expertise France", logo: "/clients/logos/expertise-france--img74.png", secteur: "Coopération internationale" },
  { nom: "Laboratoires ADWYA", logo: "/clients/logos/laboratoires-adwya--img69.png", secteur: "Pharmaceutique" },
  { nom: "Ministère de l’Équipement", logo: "/clients/logos/dgbc-ministere-de-l-equipement--img08.png", secteur: "Secteur public" },
  { nom: "SNDP", logo: "/clients/logos/sndp--img28.png", secteur: "Énergie" },
  { nom: "Tunisair", logo: "/clients/logos/tunisair--img14.png", secteur: "Transport aérien" },
  { nom: "Valeo", logo: "/clients/logos/valeo--img59.png", secteur: "Automobile" },
];

/** Le reste du portefeuille, révélé par le bouton « Afficher plus ». */
export const CLIENTS_AUTRES: Reference[] = [
  { nom: "ACTIVE CONTACT", logo: "/clients/logos/active-contact--img44.png" },
  { nom: "ADHE-ELS", logo: "/clients/logos/adhe-els--img29.png" },
  { nom: "ADVANCIA TLS", logo: "/clients/logos/advancia-tls--img56.png" },
  { nom: "ARRU", logo: "/clients/logos/arru--img05.png" },
  { nom: "ASTEEL FLASH", logo: "/clients/logos/asteel-flash--img75.png" },
  { nom: "Automotive ITAL CONNECTIONS", logo: "/clients/logos/automotive-ital-connections--img37.png" },
  { nom: "Cabletech", logo: "/clients/logos/cabletech--img41.png" },
  { nom: "Centre MaHDIA PALACE THALASSO", logo: "/clients/logos/centre-mahdia-palace-thalasso--img17.png" },
  { nom: "CEVA LOG", logo: "/clients/logos/ceva-log--img71.png" },
  { nom: "Cimenterie de BIZERTE LOG TRANS", logo: "/clients/logos/cimenterie-de-bizerte-log-trans--img50.png" },
  { nom: "clinique beau sejour", logo: "/clients/logos/clinique-beau-sejour--img67.png" },
  { nom: "CRJ", logo: "/clients/logos/crj--img24.png" },
  { nom: "ENTRAC EPPM", logo: "/clients/logos/entrac-eppm--img20.png" },
  { nom: "GFA CONSULTING GROUP", logo: "/clients/logos/gfa-consulting-group--img68.png" },
  { nom: "GTZ Identité actuelle GIZ", logo: "/clients/logos/gtz-identite-actuelle-giz--img60.png" },
  { nom: "HDC Santé", logo: "/clients/logos/hdc-sante--img39.png" },
  { nom: "HOTEL MAHDIA PALACE", logo: "/clients/logos/hotel-mahdia-palace--img18.png" },
  { nom: "HSF INDUSTRIE", logo: "/clients/logos/hsf-industrie--img40.png" },
  { nom: "JAL GROUPE TUNISIE", logo: "/clients/logos/jal-groupe-tunisie--img07.png" },
  { nom: "LABORATOIRES TERIAK SA", logo: "/clients/logos/laboratoires-teriak-sa--img52.png" },
  { nom: "Le moteur", logo: "/clients/logos/le-moteur--img77.png" },
  { nom: "LES ORANGERS BEACH", logo: "/clients/logos/les-orangers-beach--img04.png" },
  { nom: "LUMIERE LOGISTIQUE", logo: "/clients/logos/lumiere-logistique--img61.png" },
  { nom: "MAGIC LIFE", logo: "/clients/logos/magic-life--img12.png" },
  { nom: "MASMOUDI Commercial", logo: "/clients/logos/masmoudi-commercial--img36.png" },
  { nom: "MASMOUDI Industrie", logo: "/clients/logos/masmoudi-industrie--img35.png" },
  { nom: "MCSR Minoteries du Centre et du Sahel Réunies", logo: "/clients/logos/mcsr-minoteries-du-centre-et-du-sahel-reunies--img31.png" },
  { nom: "MOBITECNO Industries ADVANCIA GESTION", logo: "/clients/logos/mobitecno-industries-advancia-gestion--img57.png" },
  { nom: "MTT", logo: "/clients/logos/mtt--img13.png" },
  { nom: "RETEL", logo: "/clients/logos/retel--img09.png" },
  { nom: "SACEM TRAINING", logo: "/clients/logos/sacem-training--img54.png" },
  { nom: "SBF", logo: "/clients/logos/sbf--img11.png" },
  { nom: "SBTP", logo: "/clients/logos/sbtp--img66.png" },
  { nom: "Société des ciments de Gabes", logo: "/clients/logos/societe-des-ciments-de-gabes--img21.png" },
  { nom: "SOPAT MLIHA", logo: "/clients/logos/sopat-mliha--img42.png" },
  { nom: "SOTREGAMES", logo: "/clients/logos/sotregames--img06.png" },
  { nom: "TECHNIPLAST", logo: "/clients/logos/techniplast--img25.png" },
  { nom: "TERIAK SA", logo: "/clients/logos/teriak-sa--img49.png" },
  { nom: "TOP EVENTS AND BOOKING VAGATOURS", logo: "/clients/logos/top-events-and-booking-vagatours--img51.png" },
  { nom: "TPR", logo: "/clients/logos/tpr--img55.png" },
  { nom: "TRANSFOOD", logo: "/clients/logos/transfood--img63.png" },
  { nom: "TTEI", logo: "/clients/logos/ttei--img15.png" },
  { nom: "TUNISIE PORCELAINE", logo: "/clients/logos/tunisie-porcelaine--img73.png" },
  { nom: "UNIVERSITE MAHMOUD MATERI", logo: "/clients/logos/universite-mahmoud-materi--img47.png" },
  { nom: "VALEO EMBRAYAGE", logo: "/clients/logos/valeo-embrayage--img78.png" },
  { nom: "VALEO TUNISIE ENFIDHA", logo: "/clients/logos/valeo-tunisie-enfidha--img64.png" },
  { nom: "WIC/MIC", logo: "/clients/logos/wic-mic--img65.png" },
];
