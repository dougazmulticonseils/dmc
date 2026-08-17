import "server-only";
import nodemailer from "nodemailer";

/**
 * Envoi des notifications de demande.
 *
 * Pourquoi du SMTP et pas un service transactionnel (Resend, Postmark, SES) :
 * le volume attendu est de dix à vingt messages par mois. À cette échelle, un
 * fournisseur tiers ajoute une clé d'API à gérer, un compte à renouveler et un
 * point de panne de plus, sans rien apporter - ses atouts (rebonds, statistiques,
 * gros débits) ne servent qu'à partir de plusieurs milliers d'envois.
 *
 * L'expéditeur est la boîte du domaine, dont OVH gère déjà SPF et DKIM : c'est
 * le courrier le plus légitime possible aux yeux des filtres anti-spam.
 *
 * ⚠️ En production, l'e-mail est la SEULE trace d'une demande : le système de
 * fichiers d'un hébergement sans serveur est éphémère, l'écriture disparaît à la
 * fin de la requête. Un échec d'envoi doit donc être remonté à l'utilisateur,
 * jamais avalé.
 */

const HOTE = process.env.SMTP_HOTE;
const PORT = Number(process.env.SMTP_PORT ?? 587);
const UTILISATEUR = process.env.SMTP_UTILISATEUR;
const MOTDEPASSE = process.env.SMTP_MOTDEPASSE;
/** Destinataire des notifications. À défaut, la boîte d'envoi elle-même. */
const DESTINATAIRE = process.env.EMAIL_DESTINATAIRE ?? UTILISATEUR;

export const envoiConfigure = Boolean(HOTE && UTILISATEUR && MOTDEPASSE);

const LIBELLES: Record<string, string> = {
  type: "Type de demande",
  nom: "Nom",
  societe: "Société",
  email: "Email",
  telephone: "Téléphone",
  message: "Message",
  norme: "Norme concernée",
  formation: "Formation",
  effectif: "Effectif",
  secteur: "Secteur",
  echeance: "Échéance visée",
  disponibilites: "Disponibilités",
  participants: "Participants",
  modalite: "Modalité",
  consentement: "Consentement",
  recuLe: "Reçu le",
};

const TITRES: Record<string, string> = {
  contact: "Nouveau message",
  devis: "Demande de devis",
  "rendez-vous": "Demande de rendez-vous",
  formation: "Inscription à une formation",
};

/** Échappement : le contenu vient d'un formulaire public. */
function ech(v: string) {
  return v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function corps(demande: Record<string, string>) {
  const lignes = Object.entries(demande).filter(([, v]) => v);

  const texte = lignes
    .map(([c, v]) => `${LIBELLES[c] ?? c} : ${v}`)
    .join("\n");

  const html = `<table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:15px">
${lignes
  .map(
    ([c, v]) =>
      `<tr><td style="padding:6px 14px 6px 0;color:#5d6c82;vertical-align:top;white-space:nowrap">${ech(
        LIBELLES[c] ?? c,
      )}</td><td style="padding:6px 0;color:#0b2239">${ech(v).replace(/\n/g, "<br>")}</td></tr>`,
  )
  .join("\n")}
</table>`;

  return { texte, html };
}

/**
 * Envoie la notification. Lève en cas d'échec : l'appelant doit en informer le
 * visiteur plutôt que de lui afficher une confirmation mensongère.
 */
export async function envoyerNotification(demande: Record<string, string>) {
  if (!envoiConfigure) {
    throw new Error(
      "SMTP non configuré : renseigner SMTP_HOTE, SMTP_UTILISATEUR et SMTP_MOTDEPASSE.",
    );
  }

  const transport = nodemailer.createTransport({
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

  const type = demande.type ?? "contact";
  const { texte, html } = corps(demande);
  const qui = [demande.societe, demande.nom].filter(Boolean).join(" - ");

  await transport.sendMail({
    // L'expéditeur doit rester la boîte authentifiée, sinon SPF échoue et le
    // message part en indésirable. L'adresse du visiteur va dans replyTo.
    from: `"Site DMC" <${UTILISATEUR}>`,
    to: DESTINATAIRE,
    replyTo: demande.email || undefined,
    subject: `${TITRES[type] ?? "Demande"}${qui ? ` - ${qui}` : ""}`,
    text: texte,
    html,
  });
}
