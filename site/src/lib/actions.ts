"use server";

import fs from "node:fs/promises";
import path from "node:path";
import { envoiConfigure, envoyerAccuse, envoyerNotification } from "./email";

/**
 * Traitement des demandes entrantes (contact, devis, rendez-vous, formation).
 *
 * Deux régimes, et la différence est structurelle :
 *
 * — En développement, la demande est écrite dans `content/_demandes/`. On peut
 *   remplir un formulaire sans envoyer de vrai courrier.
 *
 * — En production, l'e-mail est la SEULE trace. Le système de fichiers d'un
 *   hébergement sans serveur est éphémère : l'écriture réussit puis disparaît
 *   à la fin de la requête. Un envoi qui échoue est donc une demande perdue,
 *   et le visiteur doit le savoir tout de suite - d'où le repli téléphonique
 *   plutôt qu'un message de confirmation mensonger.
 *
 * ⚠️ AVANT MISE EN LIGNE : renseigner SMTP_HOTE, SMTP_UTILISATEUR et
 * SMTP_MOTDEPASSE, puis vérifier une réception en boîte réelle, dossier
 * indésirable compris. Ce dernier test ne s'automatise pas.
 *
 * Ne jamais utiliser le `mail()` d'un hébergement mutualisé : les notifications
 * partent en spam et les prospects sont perdus sans qu'on le sache.
 */

export type EtatFormulaire = {
  ok: boolean;
  message?: string;
  erreurs?: Record<string, string>;
};

const DOSSIER = path.resolve(process.cwd(), "content", "_demandes");

/** Repli quand la demande n'a pas pu être transmise : on donne un autre canal. */
const ECHEC =
  "Votre demande n'a pas pu être transmise. Merci de nous appeler au " +
  "+216 28 701 729 ou d'écrire directement à contact@dougazmulticonseil.tn.";

/** Champs obligatoires par type de demande. */
const REQUIS: Record<string, string[]> = {
  contact: ["nom", "email", "message"],
  devis: ["societe", "nom", "email", "telephone"],
  "rendez-vous": ["nom", "email", "telephone"],
  formation: ["nom", "email", "societe"],
};

function estEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

export async function envoyerDemande(
  _etat: EtatFormulaire,
  data: FormData,
): Promise<EtatFormulaire> {
  const type = String(data.get("type") ?? "contact");

  // Pot de miel : rempli uniquement par les robots (backlog E14-03)
  if (String(data.get("site") ?? "")) {
    return { ok: true, message: "Merci, votre demande a bien été envoyée." };
  }

  const champs: Record<string, string> = {};
  for (const [cle, valeur] of data.entries()) {
    if (cle === "site" || typeof valeur !== "string") continue;
    // Les actions serveur de React ajoutent leurs propres entrées au FormData
    // ($ACTION_ID, $ACTION_KEY, $ACTION_1:0…). Sans ce filtre elles finissaient
    // recopiées dans la notification - illisible, et le jeton d'action n'a rien
    // à faire dans un e-mail.
    if (cle.startsWith("$")) continue;
    const v = valeur.trim();
    if (!v) continue;
    // Un groupe de cases à cocher poste une entrée PAR case cochée, toutes sous
    // le même nom. Une simple affectation ne gardait que la dernière : un
    // prospect cochant ISO 9001, 14001 et 45001 ne voyait remonter que 45001,
    // et le devis partait sur un périmètre faux sans que personne le sache.
    champs[cle] = champs[cle] ? `${champs[cle]}, ${v}` : v;
  }

  /**
   * Le matricule fiscal arrive en cinq morceaux ; on le recompose avant tout
   * traitement, sinon la notification afficherait cinq lignes séparées au lieu
   * de `1234567/A/M/000`.
   *
   * Facultatif mais indivisible : un matricule à moitié rempli n'est pas
   * exploitable pour établir un devis. On refuse donc l'entre-deux - et
   * seulement lui : tout vide reste parfaitement valide.
   */
  const MF = ["mfNum", "mfCle", "mfTva", "mfCat", "mfEtab"] as const;
  const morceaux = MF.map((c) => (champs[c] ?? "").toUpperCase());
  for (const c of MF) delete champs[c];
  const remplis = morceaux.filter(Boolean).length;
  let mfIncomplet = false;
  if (remplis === MF.length) {
    champs.matriculeFiscal = morceaux.join("/");
  } else if (remplis > 0) {
    mfIncomplet = true;
  }

  const erreurs: Record<string, string> = {};
  if (mfIncomplet) {
    erreurs.matriculeFiscal =
      "Matricule incomplet. Renseignez les cinq parties, ou laissez-les toutes vides.";
  }
  for (const c of REQUIS[type] ?? REQUIS.contact) {
    if (!champs[c]) erreurs[c] = "Ce champ est obligatoire.";
  }
  if (champs.email && !estEmail(champs.email)) {
    erreurs.email = "Cette adresse email ne semble pas valide.";
  }
  if (!champs.consentement) {
    erreurs.consentement = "Merci d'accepter l'utilisation de vos données.";
  }

  if (Object.keys(erreurs).length > 0) {
    return {
      ok: false,
      message: "Certains champs doivent être corrigés.",
      erreurs,
    };
  }

  const demande = { type, recuLe: new Date().toISOString(), ...champs };

  // Copie locale : confort de développement uniquement. En production le
  // dossier n'est pas persistant, on ne tente donc même pas l'écriture.
  if (process.env.NODE_ENV !== "production") {
    try {
      await fs.mkdir(DOSSIER, { recursive: true });
      await fs.writeFile(
        path.join(DOSSIER, `${Date.now()}-${type}.json`),
        JSON.stringify(demande, null, 2),
        "utf8",
      );
    } catch (e) {
      console.error("Copie locale de la demande impossible", e);
    }
  }

  if (!envoiConfigure) {
    // Sans SMTP configuré, une confirmation serait un mensonge : personne ne
    // recevra rien. On le dit franchement au visiteur et bruyamment au journal.
    console.error(
      "SMTP non configuré - demande NON transmise :",
      JSON.stringify(demande),
    );
    if (process.env.NODE_ENV !== "production") {
      return {
        ok: true,
        message:
          "Demande enregistrée localement (envoi d'e-mail non configuré en développement).",
      };
    }
    return { ok: false, message: ECHEC };
  }

  try {
    await envoyerNotification(demande);
  } catch (e) {
    // Journalisé avec le contenu : c'est le dernier filet avant la perte sèche.
    console.error("ÉCHEC D'ENVOI - demande perdue :", JSON.stringify(demande), e);
    return { ok: false, message: ECHEC };
  }

  // À partir d'ici la demande EST arrivée. L'accusé de réception n'est qu'un
  // confort pour le visiteur : le faire échouer la requête reviendrait à
  // afficher « votre demande n'a pas pu être transmise » alors qu'elle est
  // dans la boîte du cabinet - et à provoquer un doublon si l'internaute
  // renvoie le formulaire. On journalise et on continue.
  try {
    await envoyerAccuse(demande);
  } catch (e) {
    console.error("Accusé de réception non envoyé (demande bien reçue) :", e);
  }

  return {
    ok: true,
    message:
      "Merci, votre demande est bien enregistrée. Nous revenons vers vous sous 48 heures ouvrées.",
  };
}
