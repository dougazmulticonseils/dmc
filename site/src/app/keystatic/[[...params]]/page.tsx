import { notFound } from "next/navigation";
import Interface from "./interface";

/**
 * Verrou de l'interface d'édition.
 *
 * En stockage local, /keystatic écrit directement dans les fichiers de contenu :
 * quiconque connaît l'URL peut modifier le site. Sans conséquence sur un poste de
 * développement, inacceptable dès que l'adresse circule (tunnel de démonstration,
 * lien envoyé au client).
 *
 * `APERCU_PUBLIC=1` rend l'interface introuvable ; le site public reste entier.
 *
 * `force-dynamic` est nécessaire : sans lui la route est pré-rendue au build et
 * le garde ne s'exécute jamais à la requête.
 */
export const dynamic = "force-dynamic";

export default function KeystaticPage() {
  if (process.env.APERCU_PUBLIC === "1") notFound();
  return <Interface />;
}
