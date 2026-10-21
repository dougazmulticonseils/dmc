/**
 * Clients et partenaires du cabinet.
 *
 * Extrait de « Clients_DMC_Logos.docx », fourni par le cabinet le 19/10/2026.
 * Les autorisations d’usage sont détenues par DMC dans un document distinct,
 * confirmé par le client à cette date.
 *
 * ⚠️ Le rattachement d’un logo à un nom a d’abord été fait à l’envers : dans ce
 * document, le libellé SUIT son image, il ne la précède pas. Tout le tableau
 * était décalé d’un cran et « AFNOR Afrique de l’Ouest » portait le logo
 * d’apave. La correction est confirmée par deux faisceaux indépendants : cinq
 * logos identifiés à l’œil sur le site, et le fait que les cinq fichiers
 * partagés par plusieurs entités deviennent tous cohérents - COFICAB et COFICAB
 * Medjez el Bab, les trois SACEM, les trois VALEO, les deux MASMOUDI, les deux
 * TERIAK. Avant correction ces groupes mêlaient des sociétés sans rapport.
 *
 * ⚠️ Un fichier reste exclu : le document l’étiquette APROQUEM alors qu’il
 * porte le logo d’apave. Le document lui-même contient donc au moins une
 * erreur ; les noms ci-dessous reposent sur son exactitude partout ailleurs.
 *
 * ⚠️ Quatre logos affichés auparavant - Poulina, DRÄXLMAIER, AE Solar et
 * Barista’s - n’apparaissent PAS dans ce document. Ils en ont été retirés
 * faute de pouvoir les rattacher à la même autorisation.
 *
 * ⚠️ Aucun de ces fichiers n’a de fond transparent : ils s’affichent sur carte
 * blanche, jamais sur un aplat teinté.
 */

export interface Reference {
  nom: string;
  logo: string;
  /** Renseigné pour les seules références mises en avant. */
  secteur?: string;
}

/**
 * Les entités du groupe AFNOR citées par le répertoire du cabinet.
 *
 * ⚠️ Sept entités, UN seul fichier logo : le document porte la mention
 * « logo du groupe » pour chacune, et c'est exact - AFNOR ne décline pas sa
 * marque par filiale. Les afficher sous sept vignettes identiques passerait
 * pour un défaut d'affichage ; le logo paraît donc une fois, et les entités
 * sont nommées.
 */
export const AFNOR_ENTITES = [
  "AFAQ AFNOR Internationale",
  "AFNOR Certification",
  "AFNOR Compétences",
  "AFNOR Maroc",
  "AFNOR Océan Indien",
  "AFNOR International Indian Ocean",
  "AFNOR Afrique de l'Ouest",
];

/** AFNOR est un partenaire, pas un client - décision du cabinet du 19/10/2026. */
export const PARTENAIRES: Reference[] = [
  { nom: "AFNOR", logo: "/clients/logos/afnor--img01.png", secteur: "Certification et normalisation" },
];

/** Neuf secteurs distincts, pour dire l’étendue du portefeuille. */
export const CLIENTS_VEDETTES: Reference[] = [
  { nom: "Agrimed", logo: "/clients/logos/agrimed--img69.png", secteur: "Agroalimentaire" },
  { nom: "BIAT", logo: "/clients/logos/biat--img71.png", secteur: "Banque" },
  { nom: "CITET", logo: "/clients/logos/citet--img78.png", secteur: "Environnement" },
  { nom: "Expertise France", logo: "/clients/logos/expertise-france--img73.png", secteur: "Coopération internationale" },
  { nom: "Laboratoires ADWYA", logo: "/clients/logos/laboratoires-adwya--img68.png", secteur: "Pharmaceutique" },
  { nom: "Ministère de l’Équipement", logo: "/clients/logos/dgbc-ministere-de-l-equipement--img07.png", secteur: "Secteur public" },
  { nom: "Ola Energie", logo: "/clients/logos/ola-energie--img52.png", secteur: "Énergie" },
  { nom: "Tunisair", logo: "/clients/logos/tunisair--img13.png", secteur: "Transport aérien" },
  { nom: "Valeo", logo: "/clients/logos/valeo--img58.png", secteur: "Automobile" },
];

/** Le reste du portefeuille, révélé par le bouton « Afficher plus ». */
export const CLIENTS_AUTRES: Reference[] = [
  { nom: "ACTIA AFRICA", logo: "/clients/logos/actia-africa--img53.png" },
  { nom: "ADHE-ELS", logo: "/clients/logos/adhe-els--img28.png" },
  { nom: "ADVANCIA TLS", logo: "/clients/logos/advancia-tls--img55.png" },
  { nom: "AFROVENT", logo: "/clients/logos/afrovent--img77.png" },
  { nom: "AMT ROSE BLANCHE", logo: "/clients/logos/amt-rose-blanche--img42.png" },
  { nom: "ARDIA", logo: "/clients/logos/ardia--img31.png" },
  { nom: "ARRU", logo: "/clients/logos/arru--img04.png" },
  { nom: "ASTEEL FLASH", logo: "/clients/logos/asteel-flash--img74.png" },
  { nom: "ATTIJARI BANK", logo: "/clients/logos/attijari-bank--img09.png" },
  { nom: "Automotive ITAL CONNECTIONS", logo: "/clients/logos/automotive-ital-connections--img36.png" },
  { nom: "Cabletech", logo: "/clients/logos/cabletech--img40.png" },
  { nom: "CEVA LOG", logo: "/clients/logos/ceva-log--img70.png" },
  { nom: "CIESSE MED", logo: "/clients/logos/ciesse-med--img37.png" },
  { nom: "Cimenterie de BIZERTE LOG TRANS", logo: "/clients/logos/cimenterie-de-bizerte-log-trans--img49.png" },
  { nom: "CIMENTERIE KAIROUAN/ SOTACIB KAIROUAN", logo: "/clients/logos/cimenterie-kairouan-sotacib-kairouan--img18.png" },
  { nom: "clinique beau sejour", logo: "/clients/logos/clinique-beau-sejour--img66.png" },
  { nom: "COFICAB", logo: "/clients/logos/coficab--img32.png" },
  { nom: "EGET SARL", logo: "/clients/logos/eget-sarl--img44.png" },
  { nom: "Euro consultants", logo: "/clients/logos/euro-consultants--img21.png" },
  { nom: "EXPRESS WORLD", logo: "/clients/logos/express-world--img47.png" },
  { nom: "GFA CONSULTING GROUP", logo: "/clients/logos/gfa-consulting-group--img67.png" },
  { nom: "GTZ Identité actuelle GIZ", logo: "/clients/logos/gtz-identite-actuelle-giz--img59.png" },
  { nom: "HBH", logo: "/clients/logos/hbh--img25.png" },
  { nom: "HOTEL MAHDIA PALACE", logo: "/clients/logos/hotel-mahdia-palace--img17.png" },
  { nom: "HSF INDUSTRIE", logo: "/clients/logos/hsf-industrie--img39.png" },
  { nom: "HUTCHINSON", logo: "/clients/logos/hutchinson--img57.png" },
  { nom: "I2E EPPM SA", logo: "/clients/logos/i2e-eppm-sa--img29.png" },
  { nom: "JAL GROUPE TUNISIE", logo: "/clients/logos/jal-groupe-tunisie--img06.png" },
  { nom: "LUMIERE LOGISTIQUE", logo: "/clients/logos/lumiere-logistique--img60.png" },
  { nom: "MAGIC LIFE", logo: "/clients/logos/magic-life--img11.png" },
  { nom: "MASMOUDI Industrie", logo: "/clients/logos/masmoudi-industrie--img34.png" },
  { nom: "MG Motors", logo: "/clients/logos/mg-motors--img51.png" },
  { nom: "MOBITECNO Industries ADVANCIA GESTION", logo: "/clients/logos/mobitecno-industries-advancia-gestion--img56.png" },
  { nom: "MTT", logo: "/clients/logos/mtt--img12.png" },
  { nom: "PATES WARDA", logo: "/clients/logos/pates-warda--img61.png" },
  { nom: "pharmaplasti", logo: "/clients/logos/pharmaplasti--img75.png" },
  { nom: "RETEL", logo: "/clients/logos/retel--img08.png" },
  { nom: "SACEM INDUSTRIES", logo: "/clients/logos/sacem-industries--img45.png" },
  { nom: "SBTP", logo: "/clients/logos/sbtp--img65.png" },
  { nom: "Société des ciments de Gabes", logo: "/clients/logos/societe-des-ciments-de-gabes--img20.png" },
  { nom: "SOMATRAL SA Marque Permaflex", logo: "/clients/logos/somatral-sa-marque-permaflex--img15.png" },
  { nom: "SOPAT MLIHA", logo: "/clients/logos/sopat-mliha--img41.png" },
  { nom: "SOREAL GROUP", logo: "/clients/logos/soreal-group--img35.png" },
  { nom: "SOTREGAMES", logo: "/clients/logos/sotregames--img05.png" },
  { nom: "STAR", logo: "/clients/logos/star--img63.png" },
  { nom: "TECHNIPLAST", logo: "/clients/logos/techniplast--img24.png" },
  { nom: "TERIAK SA", logo: "/clients/logos/teriak-sa--img48.png" },
  { nom: "TOP EVENTS AND BOOKING VAGATOURS", logo: "/clients/logos/top-events-and-booking-vagatours--img50.png" },
  { nom: "TPR", logo: "/clients/logos/tpr--img54.png" },
  { nom: "TTEI", logo: "/clients/logos/ttei--img14.png" },
  { nom: "TUNIS CALL CENTER", logo: "/clients/logos/tunis-call-center--img79.png" },
  { nom: "TUNISIE PORCELAINE", logo: "/clients/logos/tunisie-porcelaine--img72.png" },
  { nom: "WIC/MIC", logo: "/clients/logos/wic-mic--img64.png" },
];
