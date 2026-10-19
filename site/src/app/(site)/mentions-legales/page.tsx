import type { Metadata } from "next";
import { NAP } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de Dougaz Multi Conseils.",
  robots: { index: false, follow: true },
};

/**
 * Identité légale de l'éditeur.
 *
 * ⚠️ Une chaîne vide masque la ligne : c'est volontaire, et c'est un manquement
 * assumé le temps que le cabinet fournisse ces valeurs (backlog E19-01). Les
 * mentions légales sont une obligation ; les laisser incomplètes est illégal,
 * mais afficher « [À COMPLÉTER] » l'est tout autant et se voit en plus.
 *
 * ⚠️ L'adresse doit être reprise au caractère près dans le pied de page, le
 * JSON-LD, la fiche Google Business et les annuaires. Deux variantes circulent
 * dans les annuaires existants : il faut trancher avant la mise en ligne.
 */
const LEGAL: [string, string][] = [
  ["Siège social", ""], // attendu du cabinet
  ["Registre national des entreprises", ""], // attendu du cabinet
  ["Matricule fiscal", ""], // attendu du cabinet
];

export default function MentionsLegalesPage() {
  return (
    <div className="container-page py-14 md:py-20">
      <h1 className="text-h1 mb-10">Mentions légales</h1>

      <div className="prose-col space-y-10">
        <section>
          <h2 className="text-h2 mb-4">Éditeur du site</h2>
          <dl className="space-y-2">
            <div>
              <dt className="inline font-medium text-ink-900">Raison sociale : </dt>
              <dd className="inline">Dougaz Multi Conseils (DMC)</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink-900">Forme juridique : </dt>
              <dd className="inline">SUARL</dd>
            </div>
            {/* Une ligne incomplète ne s'affiche pas du tout.
                Un « [À COMPLÉTER] » visible en ligne dit au visiteur que le
                site n'est pas fini ; une ligne absente ne dit rien. Les deux
                sont des manquements légaux, mais un seul se remarque.
                Renseigner la valeur dans LEGAL suffit à faire apparaître la
                ligne - aucun autre changement n'est nécessaire. */}
            {LEGAL.map(([libelle, valeur]) =>
              valeur ? (
                <div key={libelle}>
                  <dt className="inline font-medium text-ink-900">{libelle} : </dt>
                  <dd className="inline">{valeur}</dd>
                </div>
              ) : null,
            )}
            <div>
              <dt className="inline font-medium text-ink-900">Téléphone : </dt>
              <dd className="inline">{NAP.tel}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink-900">Email : </dt>
              <dd className="inline">{NAP.email}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink-900">
                Directeur de la publication :{" "}
              </dt>
              <dd className="inline">Sami Dougaz</dd>
            </div>
          </dl>
        </section>

        {/* L'hébergeur, lui, n'attend pas le client : c'est un fait vérifiable,
            et c'est la seule des quatre mentions manquantes qu'on pouvait
            renseigner sans rien demander à personne. À corriger si le site
            change un jour d'hébergement. */}
        <section>
          <h2 className="text-h2 mb-4">Hébergement</h2>
          <p>
            Netlify, Inc.
            <br />
            2325 3rd Street, Suite 215, San Francisco, CA 94107, États-Unis
            <br />
            <a
              href="https://www.netlify.com"
              className="text-brand-700 underline"
              rel="noreferrer"
            >
              netlify.com
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus de ce site - textes, programmes de formation,
            visuels, identité graphique - est la propriété de Dougaz Multi Conseils,
            sauf mention contraire. Toute reproduction sans autorisation écrite
            préalable est interdite.
          </p>
          <p className="mt-3">
            Les logos des organisations clientes sont la propriété de leurs détenteurs
            respectifs et sont publiés avec leur accord. Les dénominations de normes
            (ISO et autres) appartiennent à leurs organismes de normalisation.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Responsabilité</h2>
          <p>
            Les informations relatives aux normes et aux démarches de certification
            sont fournies à titre indicatif et ne se substituent pas aux textes
            officiels publiés par les organismes de normalisation. Les durées et coûts
            mentionnés sont des ordres de grandeur, établis au cas par cas lors du
            diagnostic initial.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Données personnelles</h2>
          <p>
            Le traitement des données collectées par les formulaires est décrit dans
            notre{" "}
            <a href="/confidentialite" className="text-brand-700 underline">
              politique de confidentialité
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
