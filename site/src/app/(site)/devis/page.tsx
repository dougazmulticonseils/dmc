import type { Metadata } from "next";
import {
  Formulaire,
  Champ,
  ZoneTexte,
  Selection,
  CasesMultiples,
  GroupeChamps,
  MatriculeFiscal,
} from "@/components/Formulaire";
import { getNormes, getFormations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Demander un devis",
  description:
    "Décrivez votre projet de certification : norme visée, secteur, effectif, échéance. Réponse sous 48 heures ouvrées avec une première estimation de délai.",
  robots: { index: false, follow: true },
};

/**
 * Les deux natures de mission qu'un devis peut couvrir.
 *
 * L'ordre compte : la valeur reçue en paramètre d'URL est résolue par index,
 * et l'accompagnement reste le choix par défaut.
 */
const PRESTATIONS = [
  "Accompagnement à la certification",
  "Audit et évaluation",
] as const;

export default async function DevisPage({
  searchParams,
}: {
  searchParams: Promise<{
    norme?: string;
    formation?: string;
    prestation?: string;
  }>;
}) {
  const [normes, formations, params] = await Promise.all([
    getNormes(),
    getFormations(),
    searchParams,
  ]);

  // Les liens « Demander un devis » des pages norme et formation transmettent
  // leur contexte : on pré-coche la norme et on rappelle la formation visée,
  // pour que le prospect n'ait pas à ressaisir ce qu'il vient de lire.
  const normePrechoisie = normes.find((n) => n.slug === params.norme)?.code;
  const formationVisee = formations.find((f) => f.slug === params.formation);

  // Une page de norme propose désormais deux portes d'entrée. Le paramètre
  // choisit laquelle est pré-sélectionnée ; toute autre valeur retombe sur
  // l'accompagnement, qui reste la demande la plus fréquente.
  const prestationPrechoisie =
    params.prestation === "audit" ? PRESTATIONS[1] : PRESTATIONS[0];

  return (
    <div className="container-page grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_320px] lg:gap-20">
      <div>
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
          Devis
        </p>
        <h1 className="text-h1 mb-5">Parlons de votre projet</h1>
        <p className="prose-col text-body-lg mb-8">
          Plus votre demande est précise, plus notre réponse le sera. Le diagnostic
          initial permet ensuite de vous donner une échéance ferme.
        </p>

        {formationVisee && (
          <div className="mb-10 rounded-card border border-line bg-brand-50 px-6 py-4">
            <p className="text-[15px]">
              Votre demande porte sur la formation{" "}
              <strong className="text-ink-900">{formationVisee.titreCourt}</strong> - {" "}
              {formationVisee.dureeJours} jour
              {formationVisee.dureeJours > 1 ? "s" : ""}.
            </p>
          </div>
        )}

        <Formulaire type="devis" libelleEnvoi="Envoyer ma demande">
          <>
              {formationVisee && (
                <input type="hidden" name="formation" value={formationVisee.titreCourt} />
              )}
              <GroupeChamps numero={1} titre="Votre entreprise">
                <Champ
                  nom="societe"
                  label="Raison sociale"
                  requis
                  autoComplete="organization"
                />
                {/* Juste sous la raison sociale : c'est le moment où le
                    demandeur a la tête aux informations administratives. */}
                <MatriculeFiscal />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Selection
                    nom="secteur"
                    label="Secteur d'activité"
                    options={[
                      "Agroalimentaire",
                      "Industrie",
                      "Cosmétique",
                      "Santé / pharmaceutique",
                      "BTP",
                      "Services",
                      "Centre de contact",
                      "Énergie",
                      "Transport / logistique",
                      "Autre",
                    ]}
                  />
                  <Selection
                    nom="effectif"
                    label="Effectif"
                    options={[
                      "Moins de 20 salariés",
                      "20 à 50",
                      "50 à 200",
                      "200 à 500",
                      "Plus de 500",
                    ]}
                  />
                </div>
              </GroupeChamps>

              <GroupeChamps numero={2} titre="Votre besoin">
                {/* En tête du groupe : c'est la question qui oriente toutes les
                    suivantes, et celle qui décide qui traitera la demande. */}
                <Selection
                  nom="prestation"
                  label="Nature de la prestation"
                  requis
                  options={[...PRESTATIONS]}
                  defaut={prestationPrechoisie}
                />
                <CasesMultiples
                  nom="normes"
                  label="Norme ou référentiel visé"
                  aide="Plusieurs choix possibles."
                  options={normes.map((n) => n.code)}
                  coches={normePrechoisie ? [normePrechoisie] : []}
                />
                <Selection
                  nom="situation"
                  label="Où en êtes-vous ?"
                  options={[
                    "Jamais certifié - première démarche",
                    "Déjà certifié - renouvellement",
                    "Déjà certifié - transition de version",
                    "Extension à une nouvelle norme",
                    "Je ne sais pas encore",
                  ]}
                />
                <Selection
                  nom="echeance"
                  label="Échéance souhaitée"
                  options={[
                    "Moins de 3 mois",
                    "3 à 6 mois",
                    "6 à 12 mois",
                    "Plus de 12 mois",
                    "Pas de date imposée",
                  ]}
                />
                <ZoneTexte
                  nom="message"
                  label="Contexte du projet"
                  aide="Ce qui déclenche la démarche, les contraintes, ce qui existe déjà."
                  lignes={6}
                />
              </GroupeChamps>

              <GroupeChamps numero={3} titre="Vos coordonnées">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Champ nom="nom" label="Nom et prénom" requis autoComplete="name" />
                  <Champ nom="fonction" label="Fonction" autoComplete="organization-title" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Champ
                    nom="email"
                    label="Email professionnel"
                    type="email"
                    requis
                    autoComplete="email"
                  />
                  <Champ
                    nom="telephone"
                    label="Téléphone"
                    type="tel"
                    requis
                    placeholder="+216 __ ___ ___"
                    autoComplete="tel"
                  />
                </div>
              </GroupeChamps>
          </>
        </Formulaire>
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-bloc bg-surface-2 p-7">
          <h2 className="text-h3 mb-4">Ce qui se passe ensuite</h2>
          <ol className="space-y-4 text-[15px]">
            {[
              "Nous vous rappelons sous 48 heures ouvrées.",
              "Un échange de 20 à 30 minutes pour cadrer le besoin.",
              "Une proposition chiffrée avec un calendrier.",
            ].map((e, i) => (
              <li key={e} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{e}</span>
              </li>
            ))}
          </ol>

          <p className="mt-6 border-t border-line pt-6 text-[15px] text-ink-500">
            Vous préférez parler de vive voix ?
          </p>
          <a
            href="tel:+21628701729"
            className="mt-2 block font-semibold text-brand-700 hover:underline"
          >
            +216 28 701 729
          </a>
        </div>
      </aside>
    </div>
  );
}
