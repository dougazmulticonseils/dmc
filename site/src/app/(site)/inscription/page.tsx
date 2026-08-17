import type { Metadata } from "next";
import Link from "next/link";
import { Formulaire, Champ, ZoneTexte, Selection } from "@/components/Formulaire";
import { getSessions, getFormations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Inscription à une session",
  description:
    "S'inscrire à une session de formation planifiée par Dougaz Multi Conseils.",
  robots: { index: false, follow: true },
};

export default async function InscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string; formation?: string }>;
}) {
  const [sessions, formations, params] = await Promise.all([
    getSessions(),
    getFormations(),
    searchParams,
  ]);

  const session = sessions.find((s) => s.slug === params.session);
  const formation =
    formations.find((f) => f.slug === (session?.formation ?? params.formation)) ?? null;

  return (
    <div className="container-page grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_320px] lg:gap-20">
      <div>
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
          Inscription
        </p>
        <h1 className="text-h1 mb-5">
          {formation ? `S'inscrire : ${formation.titreCourt}` : "S'inscrire à une session"}
        </h1>

        {session ? (
          <p className="prose-col text-body-lg mb-10">
            Session du{" "}
            <strong className="text-ink-900">
              {new Date(session.dateDebut!).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </strong>
            {session.lieu ? ` à ${session.lieu}` : ""}. Nous confirmons votre place par
            email sous 48 heures ouvrées.
          </p>
        ) : (
          <p className="prose-col text-body-lg mb-10">
            Aucune session n&apos;est sélectionnée. Indiquez la formation souhaitée
            ci-dessous : nous vous préviendrons de la prochaine date, ou vous proposerons
            une session intra-entreprise.
          </p>
        )}

        <Formulaire type="formation" libelleEnvoi="Envoyer mon inscription">
          <div className="space-y-5">
            {session && (
              <>
                <input type="hidden" name="session" value={session.slug} />
                <input
                  type="hidden"
                  name="dateSession"
                  value={session.dateDebut ?? ""}
                />
              </>
            )}
            {formation && (
              <input type="hidden" name="formation" value={formation.titreCourt} />
            )}

            {!formation && (
              <Selection
                nom="formationSouhaitee"
                label="Formation souhaitée"
                options={formations.map((f) => f.titreCourt)}
                requis
              />
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Champ nom="nom" label="Nom et prénom du participant" requis autoComplete="name" />
              <Champ nom="fonction" label="Fonction" autoComplete="organization-title" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Champ nom="societe" label="Société" requis autoComplete="organization" />
              <Selection
                nom="nbParticipants"
                label="Nombre de participants"
                options={["1", "2", "3", "4", "5 ou plus"]}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Champ nom="email" label="Email" type="email" requis autoComplete="email" />
              <Champ
                nom="telephone"
                label="Téléphone"
                type="tel"
                placeholder="+216 __ ___ ___"
                autoComplete="tel"
              />
            </div>
            <ZoneTexte
              nom="message"
              label="Précisions"
              aide="Besoins particuliers, facturation, questions sur le programme."
              lignes={4}
            />
          </div>
        </Formulaire>
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-bloc bg-surface-2 p-7">
          <h2 className="text-h3 mb-4">Ce qui se passe ensuite</h2>
          <ol className="space-y-4 text-[15px]">
            {[
              "Nous confirmons votre place sous 48 heures ouvrées.",
              "Vous recevez la convocation et le programme détaillé.",
              "Une attestation vous est remise à l'issue de la formation.",
            ].map((e, i) => (
              <li key={e} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{e}</span>
              </li>
            ))}
          </ol>

          {formation && (
            <p className="mt-6 border-t border-line pt-6 text-[15px]">
              <Link
                href={`/formations/${formation.slug}`}
                className="font-medium text-brand-700 hover:underline"
              >
                Revoir le programme
              </Link>
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
