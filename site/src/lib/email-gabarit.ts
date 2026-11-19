/**
 * Mise en forme des courriers du cabinet.
 *
 * Trois gabarits, deux régimes. La NOTIFICATION et l'ACCUSÉ répondent à un acte
 * du visiteur : ils confirment et récapitulent. La PLAQUETTE est le seul
 * courrier promotionnel - il ne part jamais seul et porte une mention de
 * retrait. Tous partagent la même enveloppe : c'est la même maison qui écrit.
 *
 * Un courrier n'est pas une page web. Les messageries interprètent le HTML
 * comme des navigateurs des années 2000 : ni flexbox, ni grille, ni feuille de
 * style externe, et Outlook rend le HTML avec le moteur de Word. D'où les
 * tableaux imbriqués et les styles en ligne - une écriture qui paraît archaïque
 * et qui est pourtant la seule qui tienne d'Outlook à Gmail.
 *
 * ── Direction visuelle ────────────────────────────────────────────────────
 * Reprise des deux modèles fournis par le client, dont la grammaire concorde :
 * cartes arrondies séparées, empilées sur un fond clair ; large rayon (24 px) ;
 * titre de forte taille ; texte confortable ; respiration généreuse. Le premier
 * modèle compose en Inter sur un encre #040b22 - soit, à deux points près, la
 * police et la couleur d'encre déjà employées par le site. La palette DMC est
 * donc conservée telle quelle, seule la mise en page change.
 *
 * Ce qui n'est PAS repris de ces modèles : leur mécanique de lettre d'information
 * - sommaire, préférences d'abonnement, pixel de suivi. Rien ici n'observe le
 * lecteur, et deux des trois courriers ne se déclenchent que sur son action.
 *
 * ── Contraintes du support ────────────────────────────────────────────────
 * — 640 px de large. Au-delà, les volets de lecture coupent la colonne droite.
 * — Aucune police distante : Gmail et Outlook les ignorent. Inter est déclarée
 *   en tête de pile et se dégrade proprement vers la police système.
 * — Le message doit rester lisible images bloquées, ce que font par défaut la
 *   plupart des messageries d'entreprise. Le logo porte donc un texte de
 *   remplacement habillé aux couleurs de la carte : bloqué, il se lit encore.
 * — Toujours une version texte. Un courrier HTML seul est un signal de spam.
 * — Le rayon des cartes n'existe pas sous Outlook, qui les rendra à angles
 *   vifs : c'est une dégradation acceptable, la structure reste lisible.
 *
 * Ce module ne fait que produire des chaînes : il n'envoie rien et ne lit aucun
 * secret. C'est `email.ts` qui s'en charge.
 */

import { services } from "../data/services";
import { SITE as SITE_PUBLIC } from "./site";

/* --------------------------------------------------------------- palette
 * Reprise de globals.css. Une contrainte y est notée et vaut ici aussi :
 * --color-brand-500 (#00bf63) plafonne à 2,43:1 sur blanc. Il ne sert JAMAIS
 * de couleur de texte - uniquement de fond, avec du #04301e par-dessus. */
const VERT = "#00bf63"; //          fond de bouton
const VERT_ENCRE = "#04301e"; //    texte posé sur ce vert (6:1)
const VERT_LIEN = "#00733c"; //     5,7:1 sur blanc - liens
const VERT_CLAIR = "#7fe8b4"; //    liens posés sur l'encre sombre
const ENCRE = "#0b2239"; //         titres, valeurs, cartes sombres
const GRIS = "#5d6c82"; //          5,4:1 sur blanc - libellés
const GRIS_SOMBRE = "#93a8c0"; //   posé sur l'encre - 6,4:1
const SURFACE = "#ffffff";
const FOND = "#f1f3f7"; //          le gris sur lequel flottent les cartes
const LIGNE = "#e6ecf3";

/** Inter d'abord, comme le modèle : présente sur les postes qui l'ont
 *  installée avec le site, remplacée sans dommage ailleurs. */
const POLICE =
  "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const RAYON = "24px";
const LARGEUR = 640;

const TEL = "+216 28 701 729";
const TEL_BRUT = "+21628701729";

/** Base des liens absolus. Un courrier n'a pas de page d'origine : tout chemin
 *  relatif y est mort.
 *
 *  `SITE_URL` reste prioritaire : sur un aperçu, l'adresse publique ne répond
 *  pas encore et les images du courrier doivent pointer vers l'aperçu. À
 *  défaut, l'adresse publique - celle de src/lib/site.ts, pas une copie. */
const SITE = (process.env.SITE_URL ?? SITE_PUBLIC).replace(/\/+$/, "");

/**
 * Logo, version blanche, posé sur les cartes encre.
 *
 * ⚠️ L'adresse retenue doit être RÉELLEMENT joignable, sinon le logo
 * n'apparaît nulle part : sur un aperçu, renseigner SITE_URL. Une image
 * d'e-mail ne peut être ni relative ni embarquée - Gmail et Outlook rejettent
 * les URI `data:`.
 *
 * Le fichier fait 1600 × 697 ; on le sert à 188 px, soit 82 px de haut.
 * Les dimensions sont écrites en attributs ET en style : sans elles, Outlook
 * affiche l'image en taille réelle et fait exploser la mise en page.
 */
const LOGO = `${SITE}/brand/logo-dmc-blanc.png`;
const LOGO_L = 188;
const LOGO_H = 82;

/* ------------------------------------------------------------- vocabulaire */

/**
 * Noms lisibles des champs.
 *
 * ⚠️ Les clés doivent correspondre EXACTEMENT aux attributs `name` des
 * formulaires. Elles avaient divergé : neuf champs réellement postés
 * (`formationSouhaitee`, `nbParticipants`, `dateSession`, `creneau`,
 * `format`, `situation`, `normes`, `fonction`, `session`) n'y figuraient pas
 * et arrivaient dans les courriers sous leur nom technique, tandis que quatre
 * entrées décrivaient des champs qui n'existaient plus.
 *
 * En ajouter un ici sans l'ajouter à ORDRE le renvoie en fin de message.
 */
export const LIBELLES: Record<string, string> = {
  type: "Type de demande",
  prestation: "Prestation demandée",
  societe: "Société",
  matriculeFiscal: "Matricule fiscal",
  secteur: "Secteur d'activité",
  effectif: "Effectif",
  normes: "Normes visées",
  situation: "Situation actuelle",
  echeance: "Échéance souhaitée",
  formation: "Formation",
  formationSouhaitee: "Formation souhaitée",
  session: "Session",
  dateSession: "Date de session",
  nbParticipants: "Nombre de participants",
  format: "Modalité",
  creneau: "Créneau souhaité",
  nom: "Nom",
  fonction: "Fonction",
  email: "Email",
  telephone: "Téléphone",
  message: "Message",
  consentement: "Consentement",
  recuLe: "Reçu le",
};

export const TITRES: Record<string, string> = {
  contact: "Nouveau message",
  devis: "Demande de devis",
  "rendez-vous": "Demande de rendez-vous",
  formation: "Inscription à une formation",
};

/** Formulation côté visiteur : « votre demande de devis ». */
const TITRES_VISITEUR: Record<string, string> = {
  contact: "votre message",
  devis: "votre demande de devis",
  "rendez-vous": "votre demande de rendez-vous",
  formation: "votre demande d'inscription",
};

/** Ordre de lecture imposé. Sans lui, les champs sortent dans l'ordre du
 *  FormData, qui suit le DOM et change dès qu'on déplace un champ. */
const ORDRE = [
  // Ce que le demandeur veut, avant qui il est : le sujet du courrier.
  "prestation",
  "societe",
  "matriculeFiscal",
  "secteur",
  "effectif",
  "normes",
  "situation",
  "echeance",
  "formation",
  "formationSouhaitee",
  "session",
  "dateSession",
  "nbParticipants",
  "format",
  "creneau",
  "nom",
  "fonction",
  "email",
  "telephone",
  // Toujours en dernier : c'est le seul champ de longueur libre, et le placer
  // ailleurs couperait la lecture du tableau en deux.
  "message",
];

/* ---------------------------------------------------------------- briques */

/** Échappement : tout ce qui suit vient d'un formulaire public. */
export function ech(v: string) {
  return v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Retours à la ligne préservés : un message saisi en paragraphes doit se lire
 *  en paragraphes. Sans cela, un texte de dix lignes arrive en un seul bloc. */
function multiligne(v: string) {
  return ech(v).replace(/\r?\n/g, "<br>");
}

/**
 * Réduction à une seule ligne, pour tout ce qui finit dans un en-tête.
 *
 * Les en-têtes d'un message sont séparés par des retours chariot. Un nom
 * contenant `\r\nBcc: …` pourrait donc greffer un en-tête supplémentaire chez
 * un client SMTP négligent. Nodemailer s'en protège, mais l'objet se construit
 * ici : autant ne pas dépendre d'une garantie qui vit deux couches plus bas.
 */
function entete(v: string) {
  // \s couvre CR, LF, tabulation, espace insecable et separateurs Unicode.
  return v.replace(/\s+/g, " ").trim();
}

/** Date lisible, à l'heure de Tunis - pas à celle du serveur, qui est en UTC
 *  et décalerait chaque horodatage d'une heure sans que personne ne le voie. */
export function dateLisible(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Tunis",
  }).format(d);
}

/**
 * Champs à afficher, ordonnés et nettoyés des rouages internes.
 *
 * La clé technique est conservée à côté du libellé : les appelants filtrent
 * dessus. Filtrer sur le libellé rendait le tri muet dès qu'un intitulé
 * changeait - un champ exclu réapparaissait sans que rien ne le signale.
 */
type Ligne = [cle: string, libelle: string, valeur: string];

function champsUtiles(demande: Record<string, string>): Ligne[] {
  const vus = new Set<string>();
  const sortie: Ligne[] = [];
  for (const cle of ORDRE) {
    const v = demande[cle];
    if (v) {
      sortie.push([cle, LIBELLES[cle] ?? cle, v]);
      vus.add(cle);
    }
  }
  // Un champ ajouté au CMS ou à un formulaire sans passer par ORDRE doit
  // quand même arriver, quitte à finir en bas : perdre une information parce
  // qu'on a oublié de la déclarer ici serait le pire des comportements.
  for (const [cle, v] of Object.entries(demande)) {
    if (!v || vus.has(cle)) continue;
    if (cle === "type" || cle === "recuLe" || cle === "consentement") continue;
    sortie.push([cle, LIBELLES[cle] ?? cle, v]);
  }
  return sortie;
}

/**
 * Bouton. Outlook n'applique pas `border-radius` : sans la forme VML
 * ci-dessous, il affiche un rectangle vert à angles vifs. Les deux versions
 * s'excluent - le commentaire conditionnel montre la VML à Outlook seul,
 * `<!--[if !mso]><!-->` cache le lien HTML à ce même Outlook.
 *
 * `arcsize="50%"` reproduit la pilule du site (--radius-btn), plus affirmée
 * que les 16 px du modèle : c'est la forme de bouton déjà employée partout
 * ailleurs, et l'identité existante prime sur la référence.
 */
function bouton(libelle: string, href: string) {
  // La VML exige une largeur en pixels, là où le HTML s'adapte au texte.
  const largeur = Math.max(210, libelle.length * 10 + 68);
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td align="center">
<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${href}" style="height:56px;v-text-anchor:middle;width:${largeur}px;" arcsize="50%" stroke="f" fillcolor="${VERT}">
<w:anchorlock/>
<center style="color:${VERT_ENCRE};font-family:Arial,sans-serif;font-size:17px;font-weight:bold;">${ech(libelle)}</center>
</v:roundrect>
<![endif]-->
<!--[if !mso]><!-->
<a href="${href}" style="background:${VERT};border-radius:999px;color:${VERT_ENCRE};display:inline-block;font-family:${POLICE};font-size:17px;font-weight:700;line-height:56px;padding:0 38px;text-align:center;text-decoration:none;letter-spacing:-0.01em;">${ech(libelle)}</a>
<!--<![endif]-->
</td></tr></table>`;
}

/**
 * Tableau libellé / valeur.
 *
 * Le libellé passe au-dessus de la valeur plutôt qu'à sa gauche : à 640 px, une
 * colonne de libellés en `nowrap` volait un tiers de la largeur au contenu, et
 * sur téléphone elle écrasait les messages longs en colonne d'un mot.
 */
function tableauChamps(lignes: Ligne[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${lignes
  .map(
    ([, libelle, val], i) => `<tr><td style="padding:${i === 0 ? "0" : "22px"} 0 0;">
${i === 0 ? "" : `<div style="border-top:1px solid ${LIGNE};height:22px;line-height:22px;font-size:0;">&nbsp;</div>`}
<div style="font-family:${POLICE};font-size:12px;font-weight:600;letter-spacing:0.09em;text-transform:uppercase;color:${GRIS};padding-bottom:7px;">${ech(libelle)}</div>
<div style="font-family:${POLICE};font-size:16px;line-height:1.62;color:${ENCRE};">${multiligne(val)}</div>
</td></tr>`,
  )
  .join("\n")}
</table>`;
}

/** Une carte : bloc arrondi posé sur le fond gris, séparé du suivant. */
function carte(contenu: string, opts: { sombre?: boolean; padding?: string } = {}) {
  const fond = opts.sombre ? ENCRE : SURFACE;
  const pad = opts.padding ?? "40px 44px";
  return `<tr><td style="padding:0 0 14px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${fond}" style="background:${fond};border-radius:${RAYON};">
<tr><td class="dmc-pad" style="padding:${pad};">
${contenu}
</td></tr>
</table>
</td></tr>`;
}

/** Carte de titre : l'accroche du message, en grande taille. */
function carteTitre(titre: string, titrePx: number, intro?: string) {
  return carte(
    `<h1 class="dmc-titre" style="margin:0;font-family:${POLICE};font-size:${titrePx}px;line-height:1.16;font-weight:700;letter-spacing:-0.025em;color:${ENCRE};">${ech(titre)}</h1>
${intro ? `<p style="margin:20px 0 0;font-family:${POLICE};font-size:17px;line-height:1.62;color:${GRIS};">${intro}</p>` : ""}`,
    { padding: "44px 44px" },
  );
}

/**
 * Carte d'appel à l'action.
 *
 * Un bouton seul au milieu d'une carte blanche ne dit pas ce qu'on gagne à
 * cliquer. Le chapeau lui donne une raison d'être - c'est aussi ce que font
 * les deux modèles, qui n'exposent jamais un bouton sans une ligne au-dessus.
 */
function carteAction(
  libelle: string,
  href: string,
  chapo?: { titre: string; texte: string },
) {
  return carte(
    (chapo
      ? `<div style="font-family:${POLICE};font-size:20px;line-height:1.45;font-weight:600;letter-spacing:-0.015em;color:${ENCRE};padding-bottom:10px;">${ech(chapo.titre)}</div>
<p style="margin:0 0 28px;font-family:${POLICE};font-size:16px;line-height:1.62;color:${GRIS};">${ech(chapo.texte)}</p>`
      : "") + bouton(libelle, href),
    { padding: chapo ? "40px 44px" : "34px 44px" },
  );
}

/** Intertitre de section, en capitales vertes. Structure la plaquette. */
function surtitre(texte: string) {
  return `<div style="font-family:${POLICE};font-size:12px;font-weight:600;letter-spacing:0.11em;text-transform:uppercase;color:${VERT_LIEN};padding-bottom:22px;">${ech(texte)}</div>`;
}

/**
 * Enveloppe commune.
 *
 * `apercu` alimente la ligne grise affichée après l'objet dans la liste des
 * messages. Laissée vide, les messageries y recopient les premiers mots du
 * code source : l'aperçu devient une bouillie de balises.
 */
function gabarit({
  apercu,
  titre,
  cartes,
  pied,
}: {
  apercu: string;
  /** Sert au <title> et à rien d'autre : le titre visible est dans `cartes`. */
  titre: string;
  /** Cartes déjà composées, empilées dans l'ordre entre identité et pied. */
  cartes: string[];
  pied: string;
}) {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" lang="fr">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light" />
<meta name="supported-color-schemes" content="light" />
<title>${ech(titre)}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
<style type="text/css">
  body{margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
  table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;}
  img{border:0;outline:none;-ms-interpolation-mode:bicubic;}
  /* Les détecteurs d'iOS repeignent en bleu tout ce qui ressemble à un
     numéro ou à une date, y compris dans le pied de page. */
  a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important;}
  @media only screen and (max-width:660px){
    .dmc-cadre{width:100%!important;}
    .dmc-pad{padding:28px 24px!important;}
    .dmc-titre{font-size:29px!important;line-height:1.18!important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${FOND};" bgcolor="${FOND}">

<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${ech(apercu)}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${FOND}" style="background:${FOND};">
<tr><td align="center" style="padding:26px 12px 34px;">

<table role="presentation" width="${LARGEUR}" cellpadding="0" cellspacing="0" border="0" class="dmc-cadre" style="width:${LARGEUR}px;max-width:${LARGEUR}px;">

${carte(
  // Les styles typographiques posés sur <img> habillent le texte de
  // remplacement : image bloquée, le lecteur voit « Dougaz Multi Conseils »
  // en blanc sur l'encre, et non un cadre vide.
  `<img src="${LOGO}" width="${LOGO_L}" height="${LOGO_H}" alt="Dougaz Multi Conseils" style="display:block;border:0;outline:none;width:${LOGO_L}px;height:${LOGO_H}px;max-width:${LOGO_L}px;font-family:${POLICE};font-size:19px;font-weight:700;letter-spacing:0.02em;color:#ffffff;" />
<div style="font-family:${POLICE};font-size:13px;line-height:1.5;color:${GRIS_SOMBRE};padding-top:14px;">Conseil, formation et audit ISO en Tunisie &middot; depuis 2009</div>`,
  { sombre: true, padding: "30px 44px" },
)}

${cartes.filter(Boolean).join("\n")}

${carte(
  `<div style="font-family:${POLICE};font-size:14px;line-height:1.7;color:${GRIS_SOMBRE};">
${pied}
</div>`,
  { sombre: true, padding: "32px 44px" },
)}

</table>
</td></tr>
</table>
</body>
</html>`;
}

/* ------------------------------------------------------------- les courriers */

export interface Courrier {
  sujet: string;
  texte: string;
  html: string;
}

/**
 * Notification interne, vers la boîte du cabinet.
 *
 * Même habillage que l'accusé - c'est la même maison qui écrit - mais un titre
 * plus mesuré : un ticket de travail lu vingt fois par mois n'a pas besoin de
 * la même emphase que le premier courrier reçu par un prospect.
 */
export function notificationInterne(demande: Record<string, string>): Courrier {
  const type = demande.type ?? "contact";
  const titre = TITRES[type] ?? "Nouvelle demande";
  const qui = [demande.societe, demande.nom].filter(Boolean).join(" - ");
  const lignes = champsUtiles(demande);
  const recu = demande.recuLe ? dateLisible(demande.recuLe) : "";

  const texte = [
    titre.toUpperCase(),
    recu ? `Reçu le ${recu}` : "",
    "",
    ...lignes.map(([, c, v]) => `${c} : ${v}`),
    "",
    demande.consentement ? "Consentement : accordé" : "",
    `-- Notification automatique du site ${SITE}`,
  ]
    .filter((l) => l !== "")
    .join("\n");

  const html = gabarit({
    apercu: `${qui || "Nouvelle demande"}${demande.telephone ? ` · ${demande.telephone}` : ""}`,
    titre,
    cartes: [
      carteTitre(
        titre,
        32,
        recu
          ? `Reçue le ${ech(recu)} via le formulaire du site.`
          : "Reçue via le formulaire du site.",
      ),
      // Le bouton reste DANS la carte des champs : c'est un courrier de travail,
      // lu vite et souvent. Lui offrir une carte à lui seul, comme sur les deux
      // courriers tournés vers l'extérieur, allongerait le message sans rien
      // ajouter - « Répondre à Untel » se passe d'introduction.
      carte(
        tableauChamps(lignes) +
          (demande.email
            ? `<div style="border-top:1px solid ${LIGNE};margin-top:30px;padding-top:30px;">
${bouton(
  demande.nom ? `Répondre à ${demande.nom}` : "Répondre",
  // `mailto:` ouvre le client de messagerie avec l'objet pré-rempli :
  // le contexte est conservé sans manipulation.
  `mailto:${encodeURIComponent(demande.email)}?subject=${encodeURIComponent(`Re : ${titre} - Dougaz Multi Conseils`)}`,
)}
</div>`
            : ""),
      ),
    ],
    pied: `Notification automatique du site <a href="${SITE}" style="color:${VERT_CLAIR};text-decoration:none;">d-multiconseils.com</a>.<br>
Répondre à ce message écrit directement au demandeur.${
      demande.consentement
        ? "<br>Le demandeur a accepté l'utilisation de ses données."
        : ""
    }`,
  });

  return { sujet: entete(`${titre}${qui ? ` - ${qui}` : ""}`), texte, html };
}

/**
 * Accusé de réception, vers le visiteur.
 *
 * C'est le seul courrier que verra un prospect, et le premier objet à l'en-tête
 * du cabinet qu'il recevra. Il remplit trois fonctions : confirmer que la
 * demande est arrivée, en conserver la trace, et donner un délai chiffré - un
 * silence de 48 heures se supporte quand on sait qu'il durera 48 heures.
 *
 * ⚠️ L'adresse saisie dans le formulaire n'est pas vérifiée. Rien n'empêche
 * d'y inscrire celle d'un tiers, qui recevrait alors ce message sans avoir
 * rien demandé. À dix ou vingt envois par mois le risque est théorique, et le
 * pot de miel écarte déjà les robots. Il cesserait de l'être si le volume
 * montait : il faudrait alors une confirmation par lien avant tout envoi.
 */
export function accuseReception(demande: Record<string, string>): Courrier {
  const type = demande.type ?? "contact";
  const objet = TITRES_VISITEUR[type] ?? "votre demande";
  const prenom = (demande.nom ?? "").trim().split(/\s+/)[0] ?? "";
  // Inutile de lui réciter ses propres coordonnées : ce qui compte, c'est la
  // trace de ce qu'il a demandé. Filtré sur la clé technique, pas sur le
  // libellé - celui-ci peut changer sans qu'on y pense.
  const IDENTITE = new Set(["nom", "fonction", "email", "telephone"]);
  const lignes = champsUtiles(demande).filter(([cle]) => !IDENTITE.has(cle));

  const texte = [
    `Bonjour${prenom ? ` ${prenom}` : ""},`,
    "",
    `Nous avons bien reçu ${objet} et nous vous remercions de votre confiance.`,
    "",
    "Un consultant l'étudie et revient vers vous sous 48 heures ouvrées.",
    "",
    ...(lignes.length
      ? [
          "Récapitulatif de votre demande :",
          "",
          ...lignes.map(([, c, v]) => `${c} : ${v}`),
          "",
        ]
      : []),
    `Si votre demande est urgente, appelez-nous au ${TEL}.`,
    "",
    "Dougaz Multi Conseils",
    "Conseil, formation et audit ISO en Tunisie",
    SITE,
  ].join("\n");

  const html = gabarit({
    apercu: "Un consultant revient vers vous sous 48 heures ouvrées.",
    titre: `Nous avons bien reçu ${objet}`,
    cartes: [
      carteTitre(
        `Nous avons bien reçu ${objet}`,
        38,
        // Le titre nomme déjà l'objet ; le répéter ici donnerait « nous avons
        // bien reçu votre demande de devis / un consultant examine votre
        // demande de devis ». Le pronom suffit et allège la lecture.
        `Bonjour${prenom ? ` ${ech(prenom)}` : ""}, merci de votre confiance. Un consultant l'étudie et revient vers vous <strong style="color:${ENCRE};font-weight:600;">sous 48 heures ouvrées</strong>.`,
      ),
      lignes.length
        ? carte(surtitre("Récapitulatif de votre demande") + tableauChamps(lignes))
        : "",
      // `/cabinet` n'a jamais existé : la page s'appelle `/a-propos`. Le lien
      // menait donc au 404 depuis chaque accusé de réception - invisible en
      // développement, où aucun accusé n'est envoyé, et repéré le 19/11/2026
      // sur le premier courrier reçu pour de vrai.
      //
      // Aucun autre lien absolu dans ce fichier : seuls `${SITE}/devis` et le
      // logo, vérifiés au passage.
      carteAction("Découvrir le cabinet", `${SITE}/a-propos`, {
        titre: "En attendant notre réponse",
        texte:
          "Nous accompagnons les organisations tunisiennes vers la certification depuis 2009. Voici comment nous travaillons, et avec qui.",
      }),
    ],
    pied: `Votre demande est urgente ? Appelez-nous au <a href="tel:${TEL_BRUT}" style="color:${VERT_CLAIR};text-decoration:none;font-weight:600;">${TEL}</a>.<br><br>
Dougaz Multi Conseils &middot; Tunis, Tunisie &middot; <a href="${SITE}" style="color:${VERT_CLAIR};text-decoration:none;">d-multiconseils.com</a><br>
Vous recevez ce message parce qu'une demande a été déposée depuis notre site.`,
  });

  return {
    sujet: entete(`Nous avons bien reçu ${objet} - Dougaz Multi Conseils`),
    texte,
    html,
  };
}

/* ------------------------------------------------------------- la plaquette */

/** Prestations d'un service, en liste aérée. */
function listePrestations(items: { titre: string; detail: string }[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${items
  .map(
    (p, i) => `<tr><td style="padding:${i === 0 ? "0" : "20px"} 0 0;">
${i === 0 ? "" : `<div style="border-top:1px solid ${LIGNE};height:20px;line-height:20px;font-size:0;">&nbsp;</div>`}
<div style="font-family:${POLICE};font-size:16px;font-weight:600;line-height:1.45;color:${ENCRE};padding-bottom:5px;">${ech(p.titre)}</div>
<div style="font-family:${POLICE};font-size:15px;line-height:1.62;color:${GRIS};">${ech(p.detail)}</div>
</td></tr>`,
  )
  .join("\n")}
</table>`;
}

/** « Pour qui » : bloc discret, adossé à un filet vert. */
function blocPourQui(items: string[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;">
<tr>
  <td width="3" bgcolor="${VERT}" style="background:${VERT};width:3px;font-size:0;line-height:0;">&nbsp;</td>
  <td style="padding:2px 0 2px 16px;">
    <div style="font-family:${POLICE};font-size:11.5px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:${VERT_LIEN};padding-bottom:8px;">Pour qui</div>
${items
  .map(
    (q) =>
      `    <div style="font-family:${POLICE};font-size:14.5px;line-height:1.55;color:${GRIS};padding-bottom:4px;">${ech(q)}</div>`,
  )
  .join("\n")}
  </td>
</tr>
</table>`;
}

/** Trois preuves, en bandeau. Chiffres alignés, libellés en dessous. */
function bandeauPreuves() {
  const P: [string, string][] = [
    ["2009", "Année de création"],
    ["100+", "Organisations accompagnées"],
    // Comptée plutôt qu'écrite en dur : la plaquette suit le catalogue si un
    // cinquième domaine apparaît. Remplace une mention d'accréditation qui
    // s'est révélée inexacte (voir BlocExpert).
    [String(services.length), "Domaines d'intervention"],
  ];
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
${P.map(
  ([chiffre, libelle], i) => `<td width="33%" valign="top" style="padding:0 ${i === 2 ? "0" : "14px"} 0 ${i === 0 ? "0" : "14px"};">
  <div style="font-family:${POLICE};font-size:23px;font-weight:700;letter-spacing:-0.02em;color:${ENCRE};padding-bottom:5px;">${ech(chiffre)}</div>
  <div style="font-family:${POLICE};font-size:13px;line-height:1.45;color:${GRIS};">${ech(libelle)}</div>
</td>`,
).join("\n")}
</tr></table>`;
}

/**
 * Plaquette commerciale : les quatre domaines d'intervention, en détail.
 *
 * Seul courrier purement promotionnel du site, et le seul qui ne réponde pas à
 * un acte du visiteur. Deux conséquences :
 *
 * — Il ne part JAMAIS tout seul. Aucun formulaire ne le déclenche : il est
 *   envoyé à la main, à quelqu'un qui l'a demandé ou avec qui le cabinet est
 *   déjà en relation. Un envoi non sollicité est du démarchage.
 * — Il porte une mention de retrait, ce dont un accusé de réception est
 *   dispensé. Faute de gestion de liste, la voie honnête à cette échelle est
 *   la réponse directe.
 *
 * Le contenu vient de `data/services.ts` : la plaquette et les pages du site
 * ne peuvent donc pas se contredire, et une correction profite aux deux.
 */
export function plaquette(destinataire?: { prenom?: string }): Courrier {
  const prenom = (destinataire?.prenom ?? "").trim();

  const cartes = [
    carteTitre(
      "La seule expertise dont vous aurez besoin",
      38,
      `${prenom ? `Bonjour ${ech(prenom)}, v` : "V"}oici le détail de nos quatre domaines d'intervention. Depuis 2009, nous accompagnons les organisations tunisiennes de leur premier diagnostic jusqu'à l'obtention du certificat - et au-delà, pour que le système reste vivant.`,
    ),
    carte(bandeauPreuves(), { padding: "32px 44px" }),
    ...services.map((s) =>
      carte(
        surtitre(s.titreCourt) +
          `<h2 style="margin:0 0 14px;font-family:${POLICE};font-size:23px;line-height:1.28;font-weight:700;letter-spacing:-0.02em;color:${ENCRE};">${ech(s.titre)}</h2>
<p style="margin:0 0 28px;font-family:${POLICE};font-size:16px;line-height:1.65;color:${GRIS};">${ech(s.accroche)}</p>
${listePrestations(s.prestations)}
${blocPourQui(s.pourQui)}`,
      ),
    ),
    carteAction("Demander un devis", `${SITE}/devis`, {
      titre: "Un projet de certification ?",
      texte:
        "Le diagnostic initial fixe une échéance ferme. Décrivez-nous votre situation, nous revenons vers vous sous 48 heures ouvrées.",
    }),
  ];

  const texte = [
    "DOUGAZ MULTI CONSEILS",
    "Conseil, formation et audit ISO en Tunisie - depuis 2009",
    "",
    prenom ? `Bonjour ${prenom},` : "Bonjour,",
    "",
    "Voici le détail de nos quatre domaines d'intervention.",
    "",
    ...services.flatMap((s) => [
      "=".repeat(58),
      s.titreCourt.toUpperCase(),
      s.titre,
      "",
      s.accroche,
      "",
      ...s.prestations.flatMap((p) => [`- ${p.titre}`, `  ${p.detail}`, ""]),
      "Pour qui :",
      ...s.pourQui.map((q) => `- ${q}`),
      "",
    ]),
    "=".repeat(58),
    "",
    `Un projet de certification ? Demandez un devis : ${SITE}/devis`,
    `Ou appelez-nous au ${TEL}.`,
    "",
    "Dougaz Multi Conseils - Tunis, Tunisie",
    SITE,
    "",
    "Pour ne plus recevoir nos communications, répondez à ce message.",
  ].join("\n");

  const html = gabarit({
    apercu:
      "Conseil, audit, formation et veille normative : le détail de nos interventions.",
    titre: "Dougaz Multi Conseils - nos domaines d'intervention",
    cartes,
    pied: `Une question ? Appelez-nous au <a href="tel:${TEL_BRUT}" style="color:${VERT_CLAIR};text-decoration:none;font-weight:600;">${TEL}</a>.<br><br>
Dougaz Multi Conseils &middot; Tunis, Tunisie &middot; <a href="${SITE}" style="color:${VERT_CLAIR};text-decoration:none;">d-multiconseils.com</a><br>
Pour ne plus recevoir nos communications, il suffit de répondre à ce message.`,
  });

  return {
    sujet: entete(
      "Conseil, audit et formation ISO - la plaquette Dougaz Multi Conseils",
    ),
    texte,
    html,
  };
}
