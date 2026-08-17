import Link from "next/link";
import type { Session } from "@/lib/content";

/**
 * Tableau des sessions planifiées d'une formation.
 *
 * Ne s'affiche que si le client a créé au moins une session dans le CMS.
 * Sans session, la fiche retombe sur « Demander cette formation » (intra ou
 * sur mesure) : on ne promet jamais une date qui n'existe pas.
 */

const STATUTS: Record<string, { libelle: string; classe: string }> = {
  ouverte: {
    libelle: "Inscriptions ouvertes",
    classe: "bg-brand-50 text-brand-800",
  },
  confirmee: {
    libelle: "Session confirmée",
    classe: "bg-brand-50 text-brand-800",
  },
  complete: { libelle: "Complète", classe: "bg-surface-2 text-ink-500" },
};

function formatDate(d?: string | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function SessionsFormation({
  sessions,
  slugFormation,
}: {
  sessions: Session[];
  slugFormation: string;
}) {
  if (sessions.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="text-h2 mb-5">Prochaines sessions</h2>
      <ul className="divide-y divide-line rounded-card border border-line">
        {sessions.map((s) => {
          const complet = s.statut === "complete" || (s.placesRestantes ?? 0) <= 0;
          const statut = STATUTS[complet ? "complete" : s.statut] ?? STATUTS.ouverte;
          return (
            <li
              key={s.slug}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="font-semibold text-ink-900">
                  {formatDate(s.dateDebut)}
                  {s.dateFin && s.dateFin !== s.dateDebut
                    ? ` au ${formatDate(s.dateFin)}`
                    : ""}
                </p>
                <p className="mt-0.5 text-sm text-ink-500">
                  {s.lieu || (s.modalite === "distanciel" ? "Classe virtuelle" : "Tunis")}
                  {typeof s.prix === "number" ? ` · ${s.prix} TND HT` : ""}
                  {!complet && typeof s.placesRestantes === "number"
                    ? ` · ${s.placesRestantes} place${s.placesRestantes > 1 ? "s" : ""} restante${s.placesRestantes > 1 ? "s" : ""}`
                    : ""}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statut.classe}`}
                >
                  {statut.libelle}
                </span>
                {!complet && (
                  <Link
                    href={`/inscription?session=${s.slug}&formation=${slugFormation}`}
                    className="rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800"
                  >
                    S&apos;inscrire
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
