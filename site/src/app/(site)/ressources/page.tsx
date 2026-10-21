import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getRessources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ressources et guides sur les normes",
  description:
    "Guides de fond sur les démarches de certification en Tunisie : transitions de version, étapes, délais, financements. Rédigés par un auditeur accrédité.",
};

const TYPES: Record<string, string> = {
  guide: "Guide",
  dossier: "Dossier",
  fiche: "Fiche pratique",
};

export default async function RessourcesPage() {
  const ressources = await getRessources();
  const [une, ...suite] = ressources;

  return (
    <>
      <section className="border-b border-line bg-surface-2 py-14 md:py-20">
        <div className="container-page">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            Ressources
          </p>
          <h1 className="text-h1 md:text-display mb-5 max-w-[38ch] text-balance">
            Comprendre avant de s&apos;engager
          </h1>
          <p className="prose-col text-body-lg">
            Des guides de fond sur les démarches de certification : ce qu&apos;elles
            mobilisent réellement, combien de temps elles prennent, et par où commencer.
          </p>
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        {ressources.length === 0 ? (
          <div className="rounded-bloc border border-line bg-surface-2 p-10 text-center">
            <h2 className="text-h3 mb-3">Les premiers guides arrivent</h2>
            <p className="prose-col mx-auto">
              Le prochain porte sur la transition ISO 9001 version 2026.
            </p>
          </div>
        ) : (
          <>
            {/* Ressource mise en avant : traitement éditorial distinct */}
            <article className="group relative mb-8 grid gap-8 rounded-bloc bg-surface-2 p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand-800">
                    {TYPES[une.type] ?? une.type}
                  </span>
                  {une.tempsLecture ? (
                    <span className="text-ink-500">{une.tempsLecture} min de lecture</span>
                  ) : null}
                </div>
                <h2 className="text-h2 mb-4 leading-tight">
                  <Link
                    href={`/ressources/${une.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {une.titre}
                  </Link>
                </h2>
                {une.chapo && <p className="prose-col text-body-lg">{une.chapo}</p>}
              </div>
              {/* Colonne de droite : l'illustration quand elle existe, sinon
                  le seul bouton comme avant. La grille de la carte est
                  inchangée - l'image occupe la colonne déjà prévue, elle n'en
                  ajoute pas. Sans image, rien ne bouge. */}
              <div className="flex flex-col justify-end gap-6 md:items-end">
                {une.image && (
                  <Image
                    src={une.image}
                    alt=""
                    aria-hidden
                    width={640}
                    height={400}
                    sizes="(max-width: 768px) 100vw, 34vw"
                    className="rounded-card aspect-[8/5] w-full object-cover"
                  />
                )}
                <span className="inline-flex w-fit items-center gap-2.5 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-brand-800">
                  Lire le guide
                </span>
              </div>
            </article>

            {suite.length > 0 && (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {suite.map((r) => (
                  <li
                    key={r.slug}
                    className="group relative flex flex-col rounded-card border border-line p-7 transition hover:border-ink-300"
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-semibold tracking-wider text-brand-700 uppercase">
                        {TYPES[r.type] ?? r.type}
                      </span>
                      {r.tempsLecture ? (
                        <span className="text-ink-300">{r.tempsLecture} min</span>
                      ) : null}
                    </div>
                    <h2 className="text-h3 mb-3 leading-snug">
                      <Link
                        href={`/ressources/${r.slug}`}
                        className="after:absolute after:inset-0 group-hover:text-brand-800"
                      >
                        {r.titre}
                      </Link>
                    </h2>
                    {r.chapo && <p className="flex-1 text-[15px]">{r.chapo}</p>}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </>
  );
}
