import type { Metadata } from "next";
import Link from "next/link";
import {
  getFormations,
  getDomaines,
  getSessions,
  MODALITE_LABEL,
  type Modalite,
} from "@/lib/content";
import RechercheFormations from "@/components/RechercheFormations";
import BadgeNiveau, { type Niveau, libelleNiveau } from "@/components/BadgeNiveau";

export const metadata: Metadata = {
  title: "Catalogue de formations ISO en Tunisie",
  description:
    "Formations aux normes ISO 9001, 14001, 45001, 22000, 50001, 22716 et 37001, audit interne et outils qualité. Inter, intra ou sur mesure.",
};

const TRIS: Record<string, string> = {
  pertinence: "Pertinence",
  "duree-asc": "Durée croissante",
  "duree-desc": "Durée décroissante",
  alpha: "Ordre alphabétique",
};

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ domaine?: string; tri?: string; q?: string }>;
}) {
  const [params, formations, domaines, sessions] = await Promise.all([
    searchParams,
    getFormations(),
    getDomaines(),
    getSessions(),
  ]);
  const { domaine, tri = "pertinence", q = "" } = params;

  // Formations ayant au moins une session planifiée : elles portent un repère
  const avecSession = new Set(sessions.map((s) => s.formation));

  /** Recherche insensible aux accents : « cosmetique » trouve « cosmétiques ».
   *  Les points de code sont écrits en \u pour ne pas dépendre de caractères
   *  combinants littéraux dans le fichier source. */
  const normaliser = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  let liste = formations;
  if (domaine) liste = liste.filter((f) => f.domaine === domaine);
  if (q.trim().length >= 2) {
    const t = normaliser(q.trim());
    liste = liste.filter(
      (f) =>
        normaliser(f.titreCourt).includes(t) ||
        normaliser(f.titre).includes(t) ||
        normaliser(f.resume).includes(t) ||
        normaliser(f.domaine).includes(t) ||
        f.programme.some((m) => normaliser(m).includes(t)),
    );
  }

  liste = [...liste].sort((a, b) => {
    if (tri === "duree-asc") return a.dureeJours - b.dureeJours;
    if (tri === "duree-desc") return b.dureeJours - a.dureeJours;
    if (tri === "alpha") return a.titreCourt.localeCompare(b.titreCourt, "fr");
    return 0; // pertinence : l'ordre défini dans le CMS
  });

  const lienAvec = (maj: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const suivant = { domaine, tri, q, ...maj };
    if (suivant.domaine) p.set("domaine", suivant.domaine);
    if (suivant.tri && suivant.tri !== "pertinence") p.set("tri", suivant.tri);
    if (suivant.q) p.set("q", suivant.q);
    const s = p.toString();
    return s ? `/formations?${s}` : "/formations";
  };

  return (
    <>
      <section className="border-b border-line bg-surface-2 py-14 md:py-20">
        <div className="container-page">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            Formations
          </p>
          <h1 className="text-h1 md:text-display mb-5 max-w-[20ch]">
            Se former aux normes avec un auditeur accrédité
          </h1>
          <p className="prose-col text-body-lg">
            Nos formations sont animées par un consultant-formateur certifié AFAQ AFNOR.
            Elles se poursuivent naturellement par un accompagnement à la certification
            lorsque votre organisation décide de franchir le pas.
          </p>
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        <RechercheFormations valeur={q} domaine={domaine} tri={tri} />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Filtrer par domaine">
            <ul className="flex flex-wrap gap-2">
              <li>
                <Link
                  href={lienAvec({ domaine: undefined })}
                  aria-current={!domaine ? "true" : undefined}
                  className={`inline-block rounded-full border px-4 py-2 text-sm transition ${
                    !domaine
                      ? "border-brand-700 bg-brand-50 font-semibold text-ink-900"
                      : "border-line text-ink-500 hover:border-ink-300"
                  }`}
                >
                  Toutes
                </Link>
              </li>
              {domaines.map((d) => (
                <li key={d}>
                  <Link
                    href={lienAvec({ domaine: d })}
                    aria-current={domaine === d ? "true" : undefined}
                    className={`inline-block rounded-full border px-4 py-2 text-sm transition ${
                      domaine === d
                        ? "border-brand-700 bg-brand-50 font-semibold text-ink-900"
                        : "border-line text-ink-500 hover:border-ink-300"
                    }`}
                  >
                    {d}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Trier" className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-ink-500">Trier :</span>
            {Object.entries(TRIS).map(([cle, label]) => (
              <Link
                key={cle}
                href={lienAvec({ tri: cle })}
                aria-current={tri === cle ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  tri === cle
                    ? "bg-ink-900 font-medium text-white"
                    : "text-ink-500 hover:bg-surface-2 hover:text-ink-900"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <p aria-live="polite" className="mb-8 text-sm text-ink-500">
          {liste.length} formation{liste.length > 1 ? "s" : ""}
          {domaine ? ` en ${domaine.toLowerCase()}` : ""}
          {q.trim() ? ` pour « ${q.trim()} »` : ""}
        </p>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {liste.map((f) => (
            <li
              key={f.slug}
              className="group relative flex flex-col rounded-card border border-line bg-surface p-6 transition hover:border-ink-300 hover:shadow-[0_4px_16px_rgba(11,34,57,0.08)]"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
                    {f.domaine}
                  </span>
                  {avecSession.has(f.slug) && (
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-800">
                      Session planifiée
                    </span>
                  )}
                </div>
                <BadgeNiveau niveau={f.niveau as Niveau} />
              </div>

              <h2 className="text-h3 mb-3 leading-snug">
                <Link
                  href={`/formations/${f.slug}`}
                  className="after:absolute after:inset-0 group-hover:text-brand-800"
                >
                  {f.titreCourt}
                </Link>
              </h2>

              <p className="mb-5 flex-1 text-[15px]">{f.resume}</p>

              <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-4 text-sm text-ink-500">
                <div>
                  <dt className="sr-only">Durée</dt>
                  <dd>
                    <strong className="font-semibold text-ink-900">
                      {f.dureeJours} j
                    </strong>{" "}
                    ({f.dureeHeures} h)
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Modalités</dt>
                  <dd>
                    {f.modalites.map((m) => MODALITE_LABEL[m as Modalite]).join(" · ")}
                  </dd>
                </div>
                {/* Le médaillon est décoratif ; le niveau doit exister en texte
                    pour être lu, indexé et cherché. */}
                <div>
                  <dt className="sr-only">Niveau</dt>
                  <dd>{libelleNiveau(f.niveau as Niveau)}</dd>
                </div>
                {typeof f.prix === "number" && (
                  <div>
                    <dt className="sr-only">Tarif</dt>
                    <dd className="font-semibold text-ink-900">{f.prix} TND HT</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ul>

        {liste.length === 0 && (
          <div className="rounded-bloc border border-line bg-surface-2 p-10 text-center">
            <h2 className="text-h3 mb-3">Aucune formation ne correspond</h2>
            <p className="prose-col mx-auto mb-6">
              Nous construisons aussi des formations sur mesure à partir de vos besoins.
            </p>
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Décrire mon besoin
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
