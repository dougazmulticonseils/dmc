import type { Metadata } from "next";
import { NAP } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de Dougaz Multi Conseils.",
  robots: { index: false, follow: true },
};

/**
 * ⚠️ Les champs marqués [À COMPLÉTER] attendent les informations du client
 * (backlog E19-01). Deux adresses différentes circulent dans les annuaires
 * existants : il faut trancher avant la mise en ligne, et la valeur retenue
 * doit être reprise à l'identique dans le footer, le JSON-LD, la fiche Google
 * Business et les annuaires.
 */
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
            <div>
              <dt className="inline font-medium text-ink-900">Siège social : </dt>
              <dd className="inline">{NAP.adresse} - [À COMPLÉTER : adresse exacte]</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink-900">
                Registre national des entreprises :{" "}
              </dt>
              <dd className="inline">[À COMPLÉTER]</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink-900">Matricule fiscal : </dt>
              <dd className="inline">[À COMPLÉTER]</dd>
            </div>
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

        <section>
          <h2 className="text-h2 mb-4">Hébergement</h2>
          <p>[À COMPLÉTER : nom, adresse et téléphone de l&apos;hébergeur]</p>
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
