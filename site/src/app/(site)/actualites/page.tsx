import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Actualités et veille normative",
  description:
    "Veille sur les révisions de normes, actualités du cabinet et retours de terrain sur les démarches de certification en Tunisie.",
};

const CATEGORIES: Record<string, string> = {
  veille: "Veille normative",
  cabinet: "Vie du cabinet",
  formation: "Formation",
  certification: "Certification client",
};

export default async function ActualitesPage() {
  const articles = await getArticles();

  return (
    <>
      <section className="border-b border-line bg-surface-2 py-14 md:py-20">
        <div className="container-page">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            Actualités
          </p>
          <h1 className="text-h1 md:text-display mb-5 max-w-[38ch] text-balance">
            Veille normative et vie du cabinet
          </h1>
          <p className="prose-col text-body-lg">
            Les révisions de normes, ce qu&apos;elles changent concrètement, et ce que
            nous observons sur le terrain.
          </p>
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        {articles.length === 0 ? (
          <div className="rounded-bloc border border-line bg-surface-2 p-10 text-center">
            <h2 className="text-h3 mb-3">Les premiers articles arrivent</h2>
            <p className="prose-col mx-auto mb-6">
              Le premier guide en préparation porte sur la transition ISO 9001
              version 2026 - un sujet qui concerne toutes les entreprises tunisiennes
              déjà certifiées.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Être prévenu de sa parution
            </Link>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <li
                key={a.slug}
                className="group relative flex flex-col rounded-card border border-line p-7 transition hover:border-ink-300"
              >
                <div className="mb-3 flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold tracking-wider text-brand-700 uppercase">
                    {CATEGORIES[a.categorie] ?? a.categorie}
                  </span>
                  {a.date && (
                    <time dateTime={a.date} className="text-ink-300">
                      {new Date(a.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                  )}
                </div>
                <h2 className="text-h3 mb-3 leading-snug">
                  <Link
                    href={`/actualites/${a.slug}`}
                    className="after:absolute after:inset-0 group-hover:text-brand-800"
                  >
                    {a.titre}
                  </Link>
                </h2>
                {a.chapo && <p className="flex-1 text-[15px]">{a.chapo}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
