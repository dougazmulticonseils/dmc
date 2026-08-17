import Image from "next/image";

/**
 * Fiches d'équipe, sur le rythme des pages « Our People » des grands cabinets :
 * portrait rond, nom en serif, fonction, courte présentation, contacts.
 *
 * Sans photographie, on affiche les initiales sur un disque teinté plutôt qu'une
 * silhouette générique. Une silhouette anonyme sur une page qui présente des
 * personnes produit exactement l'effet inverse de celui recherché.
 */

/**
 * Les champs facultatifs sont typés `string | null` et non `string | undefined` :
 * c'est la forme que rend le lecteur du CMS, un champ vide valant `null`.
 * Redéclarer un contrat plus étroit obligerait à convertir à chaque appel.
 */
export interface Personne {
  slug: string;
  nom: string;
  role?: string | null;
  lieu?: string | null;
  bio?: string | null;
  photo?: string | null;
  email?: string | null;
  linkedin?: string | null;
  accreditations?: readonly string[];
}

function initiales(nom: string) {
  return nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? "")
    .join("");
}

function Portrait({ personne }: { personne: Personne }) {
  if (personne.photo) {
    return (
      <Image
        src={personne.photo}
        alt=""
        aria-hidden
        width={160}
        height={160}
        className="h-28 w-28 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="bg-brand-50 text-brand-800 flex h-28 w-28 shrink-0 items-center justify-center rounded-full text-2xl font-semibold"
    >
      {initiales(personne.nom)}
    </span>
  );
}

function Enveloppe() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <path d="M2 5.5A1.5 1.5 0 013.5 4h17A1.5 1.5 0 0122 5.5v13a1.5 1.5 0 01-1.5 1.5h-17A1.5 1.5 0 012 18.5v-13zm2.2.5l7.8 5.6L19.8 6H4.2z" />
    </svg>
  );
}

function LinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5A2.5 2.5 0 112.5 6 2.5 2.5 0 014.98 3.5zM3 8.98h4v12H3zM9.5 8.98h3.8v1.64h.05a4.2 4.2 0 013.77-2.07c4.03 0 4.78 2.65 4.78 6.1v6.33h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96v5.7h-4z" />
    </svg>
  );
}

export default function FichesPersonnes({
  personnes,
}: {
  personnes: Personne[];
}) {
  if (personnes.length === 0) return null;

  return (
    <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
      {personnes.map((p) => (
        <li key={p.slug} className="flex gap-6">
          <Portrait personne={p} />

          <div className="min-w-0 flex-1">
            <h3 className="text-h3 mb-1 leading-tight">{p.nom}</h3>
            {(p.role || p.lieu) && (
              <p className="text-ink-500 mb-3 text-[15px] font-medium">
                {[p.role, p.lieu].filter(Boolean).join(", ")}
              </p>
            )}
            {p.bio && <p className="text-[15px] leading-relaxed">{p.bio}</p>}

            {p.accreditations && p.accreditations.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {p.accreditations.map((a) => (
                  <li key={a} className="flex gap-2.5 text-[14px]">
                    <span
                      aria-hidden
                      className="bg-brand-500 text-brand-encre mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                    >
                      &#10003;
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            )}

            {(p.email || p.linkedin) && (
              <div className="mt-4 flex items-center gap-2.5">
                {p.email && (
                  <a
                    href={`mailto:${p.email}`}
                    aria-label={`Écrire à ${p.nom}`}
                    className="bg-ink-900 hover:bg-brand-800 flex h-8 w-8 items-center justify-center rounded-full text-white transition"
                  >
                    <Enveloppe />
                  </a>
                )}
                {p.linkedin && (
                  <a
                    href={p.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Profil LinkedIn de ${p.nom} - nouvelle fenêtre`}
                    className="bg-ink-900 hover:bg-brand-800 flex h-8 w-8 items-center justify-center rounded-full text-white transition"
                  >
                    <LinkedIn />
                  </a>
                )}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
