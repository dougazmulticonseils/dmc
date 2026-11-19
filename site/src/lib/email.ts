import "server-only";
import nodemailer from "nodemailer";
import {
  accuseReception,
  notificationInterne,
  plaquette,
} from "./email-gabarit";

/**
 * Envoi des courriers déclenchés par les formulaires.
 *
 * Deux messages partent pour une demande :
 *
 * — la NOTIFICATION vers le cabinet, qui est la demande elle-même ;
 * — l'ACCUSÉ vers le visiteur, qui est un confort.
 *
 * La distinction n'est pas cosmétique : elle décide de ce qu'on fait en cas
 * d'échec. Perdre la notification, c'est perdre un prospect - il faut le dire
 * au visiteur. Perdre l'accusé n'a aucune conséquence : la demande est arrivée.
 * C'est `actions.ts` qui applique cette politique ; ici, les deux fonctions
 * lèvent et laissent l'appelant trancher.
 *
 * Pourquoi du SMTP et pas un service transactionnel : le volume attendu est de
 * dix à vingt messages par mois. À cette échelle, un fournisseur tiers ajoute
 * une clé d'API à gérer, un compte à renouveler et un point de panne de plus,
 * sans rien apporter - ses atouts (rebonds, statistiques, gros débits) ne
 * servent qu'à partir de plusieurs milliers d'envois.
 *
 * ⚠️ En production, l'e-mail est la SEULE trace d'une demande : le système de
 * fichiers d'un hébergement sans serveur est éphémère, l'écriture disparaît à
 * la fin de la requête.
 *
 * ⚠️ AVANT MISE EN LIGNE : vérifier une réception en boîte réelle, dossier
 * indésirable compris. Ce test-là ne s'automatise pas.
 */

const HOTE = process.env.SMTP_HOTE;
const PORT = Number(process.env.SMTP_PORT ?? 587);
const UTILISATEUR = process.env.SMTP_UTILISATEUR;
const MOTDEPASSE = process.env.SMTP_MOTDEPASSE;

/**
 * Adresse affichée comme expéditeur.
 *
 * Avec une boîte du domaine, elle se confond avec l'identifiant SMTP. Avec un
 * relais transactionnel, les deux divergent : on s'authentifie auprès du relais
 * sous un login qui lui appartient, tout en envoyant au nom de
 * `contact@d-multiconseils.com`. Sans cette séparation, les visiteurs
 * recevraient un accusé signé d'un identifiant technique.
 *
 * Le droit d'employer cette adresse ne vient pas d'ici : il vient des
 * enregistrements SPF et DKIM posés sur le domaine. Sans eux le message part
 * quand même - et atterrit en indésirable.
 */
const EXPEDITEUR = process.env.EMAIL_EXPEDITEUR ?? UTILISATEUR;

/** Destinataire des notifications. À défaut, l'adresse d'expédition. */
const DESTINATAIRE = process.env.EMAIL_DESTINATAIRE ?? EXPEDITEUR;

export const envoiConfigure = Boolean(HOTE && UTILISATEUR && MOTDEPASSE);

/** Créé à la première demande et réutilisé : ouvrir une connexion SMTP par
 *  message gaspillerait une poignée de main TLS à chaque envoi. */
let cache: nodemailer.Transporter | null = null;

function transport() {
  if (!envoiConfigure) {
    throw new Error(
      "SMTP non configuré : renseigner SMTP_HOTE, SMTP_UTILISATEUR et SMTP_MOTDEPASSE.",
    );
  }
  cache ??= nodemailer.createTransport({
    host: HOTE,
    port: PORT,
    // 465 impose TLS d'emblée ; 587 démarre en clair puis passe en STARTTLS.
    secure: PORT === 465,
    auth: { user: UTILISATEUR, pass: MOTDEPASSE },
    // Sans ces délais, un serveur de mail injoignable laisse la requête ouverte
    // et le visiteur bloqué sur « Envoi en cours… » indéfiniment. Mieux vaut
    // échouer en quelques secondes et proposer le téléphone.
    connectionTimeout: 8000,
    greetingTimeout: 6000,
    socketTimeout: 12000,
  });
  return cache;
}

/**
 * Notification vers le cabinet. Lève en cas d'échec : l'appelant doit en
 * informer le visiteur plutôt que de lui afficher une confirmation mensongère.
 */
export async function envoyerNotification(demande: Record<string, string>) {
  const { sujet, texte, html } = notificationInterne(demande);

  await transport().sendMail({
    from: `"Site DMC" <${EXPEDITEUR}>`,
    to: DESTINATAIRE,
    // Jamais l'adresse du visiteur en expéditeur : elle contreviendrait au SPF
    // de SON domaine et le message partirait en indésirable. Ici, elle permet
    // de répondre d'un clic sans usurper personne.
    replyTo: demande.email || undefined,
    subject: sujet,
    text: texte,
    html,
  });
}

/**
 * Accusé de réception vers le visiteur. Lève également, mais son échec ne doit
 * pas remonter jusqu'à l'utilisateur : voir `actions.ts`.
 */
export async function envoyerAccuse(demande: Record<string, string>) {
  if (!demande.email) return;
  const { sujet, texte, html } = accuseReception(demande);

  await transport().sendMail({
    from: `"Dougaz Multi Conseils" <${EXPEDITEUR}>`,
    to: demande.email,
    // ⚠️ PAS `DESTINATAIRE` ici. Depuis le 19/11/2026 les notifications
    // sont routées vers la boîte personnelle que le cabinet relève déjà ;
    // la poser en réponse de l'accusé la révélerait à chaque visiteur, alors
    // que le site n'affiche volontairement que l'adresse du domaine.
    // `EXPEDITEUR` est une vraie boîte du domaine : une réponse y arrive.
    replyTo: EXPEDITEUR || undefined,
    subject: sujet,
    text: texte,
    html,
  });
}

/**
 * Plaquette commerciale, envoyée à la main.
 *
 * ⚠️ Aucun formulaire ne l'appelle, et c'est délibéré. Un envoi automatique à
 * une adresse non vérifiée serait du démarchage : le courrier ne répond à
 * aucune action du destinataire, contrairement aux deux autres. Il s'adresse à
 * quelqu'un qui l'a demandé, ou avec qui le cabinet est déjà en relation.
 *
 * Le jour où un bouton « recevoir la plaquette » existera, il faudra une
 * confirmation par lien avant l'envoi - sans quoi n'importe qui pourra en
 * inonder l'adresse d'un tiers.
 */
export async function envoyerPlaquette(
  destinataire: string,
  prenom?: string,
) {
  const { sujet, texte, html } = plaquette(prenom ? { prenom } : undefined);

  await transport().sendMail({
    from: `"Dougaz Multi Conseils" <${EXPEDITEUR}>`,
    to: destinataire,
    replyTo: DESTINATAIRE || undefined,
    subject: sujet,
    text: texte,
    html,
  });
}
