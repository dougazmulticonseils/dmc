import type { Metadata } from "next";
import { Formulaire, Champ, ZoneTexte, Selection } from "@/components/Formulaire";

export const metadata: Metadata = {
  title: "Réserver un rendez-vous",
  description:
    "Réserver un échange de 30 minutes avec Dougaz Multi Conseils pour cadrer votre projet de certification. Sans engagement.",
  robots: { index: false, follow: true },
};

/**
 * Demande de rendez-vous.
 *
 * ⚠️ Ce n'est pas une réservation en ligne : il n'y a pas d'agenda connecté.
 * Le visiteur indique ses disponibilités, DMC confirme le créneau. La prise de
 * rendez-vous automatique (Cal.com) est en phase 2 du backlog (E23-06) car elle
 * suppose un agenda tenu à jour en permanence - sans quoi la promesse du bouton
 * n'est pas tenue.
 */
export default function RendezVousPage() {
  return (
    <div className="container-page grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_320px] lg:gap-20">
      <div>
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
          Rendez-vous
        </p>
        <h1 className="text-h1 mb-5">Réserver un échange de 30 minutes</h1>
        <p className="prose-col text-body-lg mb-12">
          Un premier échange sans engagement pour comprendre votre situation, la norme
          concernée et l&apos;échéance visée. Indiquez vos disponibilités, nous
          confirmons le créneau par email.
        </p>

        <FormulaireRdv />
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-bloc bg-surface-2 p-7">
          <h2 className="text-h3 mb-4">Au programme</h2>
          <ul className="space-y-3 text-[15px]">
            {[
              "Votre contexte et ce qui déclenche la démarche",
              "La norme concernée et son périmètre",
              "Un ordre de grandeur de délai et de charge interne",
              "Les étapes d'un accompagnement",
            ].map((e) => (
              <li key={e} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                />
                <span>{e}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-6 text-[15px] text-ink-500">
            Vous préférez appeler directement ?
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

function FormulaireRdv() {
  return (
    <Formulaire type="rendez-vous" libelleEnvoi="Demander ce créneau">
      <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Champ nom="nom" label="Nom et prénom" requis autoComplete="name" />
            <Champ nom="societe" label="Société" autoComplete="organization" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Champ
              nom="email"
              label="Email"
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
          <div className="grid gap-5 sm:grid-cols-2">
            <Selection
              nom="format"
              label="Format souhaité"
              options={["Visioconférence", "Téléphone", "Dans nos locaux", "Chez vous"]}
            />
            <Selection
              nom="creneau"
              label="Moment qui vous arrange"
              options={[
                "Matin (8h30 - 12h)",
                "Après-midi (14h - 17h30)",
                "Indifférent",
              ]}
            />
          </div>
          <ZoneTexte
            nom="message"
            label="Vos disponibilités et le sujet"
            aide="Indiquez deux ou trois créneaux qui vous conviennent."
            lignes={5}
          />
      </div>
    </Formulaire>
  );
}
