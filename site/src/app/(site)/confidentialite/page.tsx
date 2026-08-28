import type { Metadata } from "next";
import { NAP } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Dougaz Multi Conseils collecte, utilise et conserve les données transmises via son site.",
  robots: { index: false, follow: true },
};

/**
 * Rédigée au regard de la loi tunisienne n° 2004-63 relative à la protection des
 * données à caractère personnel (autorité : INPDP), avec les mentions RGPD
 * utiles si des prospects européens utilisent les formulaires.
 *
 * ⚠️ Le contact données doit être nommé avant la mise en ligne (backlog E19-05).
 * Un juriste doit relire ce texte : il est structurellement complet mais n'a pas
 * valeur d'avis juridique.
 */
export default function ConfidentialitePage() {
  return (
    <div className="container-page py-14 md:py-20">
      <h1 className="text-h1 mb-4">Politique de confidentialité</h1>
      <p className="prose-col mb-10 text-ink-500">
        Dernière mise à jour : {new Date().toLocaleDateString("fr-FR")}
      </p>

      <div className="prose-col space-y-10">
        <section>
          <h2 className="text-h2 mb-4">Qui traite vos données</h2>
          <p>
            Dougaz Multi Conseils (DMC), {NAP.adresse}, est responsable du traitement
            des données collectées sur ce site. Contact : {NAP.email} - {NAP.tel}.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Quelles données et pourquoi</h2>
          <p className="mb-4">
            Nous ne collectons que ce que vous nous transmettez volontairement via les
            formulaires du site.
          </p>
          <ul className="space-y-3">
            {[
              [
                "Formulaire de contact",
                "Nom, société, email, téléphone, message. Finalité : répondre à votre demande.",
              ],
              [
                "Demande de devis",
                // Le matricule fiscal est une donnée d'identification de
                // l'entreprise, facultative, ajoutée le 28/08/2026. L'omettre
                // ici rendrait cette déclaration fausse dès la mise en ligne
                // du champ.
                "Coordonnées, société, matricule fiscal (facultatif), nature de la prestation, secteur, effectif, normes visées, échéance. Finalité : établir une proposition adaptée, et l'assortir des mentions fiscales exactes lorsque le matricule est fourni.",
              ],
              [
                "Demande de rendez-vous",
                "Coordonnées et disponibilités. Finalité : convenir d'un créneau.",
              ],
              [
                "Mesure d'audience",
                "Données de navigation anonymisées, uniquement après votre consentement explicite.",
              ],
            ].map(([titre, detail]) => (
              <li key={titre} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                />
                <span>
                  <strong className="text-ink-900">{titre}</strong> - {detail}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Base légale</h2>
          <p>
            Le traitement repose sur votre consentement, recueilli explicitement avant
            l&apos;envoi de chaque formulaire, et sur l&apos;intérêt légitime de
            répondre à une sollicitation commerciale que vous avez initiée.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Combien de temps</h2>
          <p>
            Les demandes non converties sont conservées 24 mois à compter du dernier
            échange, puis supprimées. Les données liées à une relation contractuelle
            sont conservées selon les durées légales de conservation applicables.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Qui y a accès</h2>
          <p>
            Vos données sont accessibles aux seules personnes de DMC en charge du
            traitement de votre demande. Elles ne sont ni cédées, ni louées, ni
            revendues. Les prestataires techniques (hébergement, envoi d&apos;emails)
            n&apos;y accèdent que pour les besoins du service.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Vos droits</h2>
          <p className="mb-3">
            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;
            opposition et de suppression de vos données. Pour l&apos;exercer, écrivez à{" "}
            <a href={`mailto:${NAP.email}`} className="text-brand-700 underline">
              {NAP.email}
            </a>
            .
          </p>
          <p>
            En Tunisie, vous pouvez saisir l&apos;Instance nationale de protection des
            données personnelles (INPDP). Si vous résidez dans l&apos;Union européenne,
            vous pouvez saisir l&apos;autorité de contrôle de votre pays.
          </p>
        </section>

        <section>
          <h2 className="text-h2 mb-4">Cookies</h2>
          <p>
            Le site ne dépose aucun cookie de mesure d&apos;audience tant que vous
            n&apos;avez pas accepté. Un seul élément est stocké dans votre navigateur :
            votre réponse au bandeau de consentement, afin de ne pas vous la redemander.
            Vous pouvez l&apos;effacer en vidant les données du site dans votre
            navigateur.
          </p>
        </section>
      </div>
    </div>
  );
}
