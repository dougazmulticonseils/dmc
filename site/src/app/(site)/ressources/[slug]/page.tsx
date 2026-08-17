import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContenuMdx from "@/components/ContenuMdx";
import { getRessource, getRessources, getNormes } from "@/lib/content";

export async function generateStaticParams() {
  const ressources = await getRessources();
  return ressources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = await getRessource(slug);
  if (!r) return {};
  return {
    title: r.seo.metaTitle ? { absolute: r.seo.metaTitle } : r.titre,
    description: r.seo.metaDescription || r.chapo || undefined,
    alternates: { canonical: `/ressources/${slug}` },
  };
}

export default async function RessourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = await getRessource(slug);
  if (!r) notFound();

  const [toutesNormes, autres] = await Promise.all([getNormes(), getRessources()]);
  const normes = r.normesLiees
    .map((s) => toutesNormes.find((n) => n.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const corps = await r.corps();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: r.titre,
    description: r.chapo ?? "",
    dateModified: r.dateMaj ?? undefined,
    author: {
      "@type": "Person",
      name: "Sami Dougaz",
      url: "https://dougaz-conseils.tn/a-propos/sami-dougaz",
    },
    publisher: { "@type": "Organization", name: "Dougaz Multi Conseils" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Fil d'Ariane" className="border-b border-line bg-surface-2">
        <ol className="container-page flex flex-wrap gap-2 py-4 text-sm text-ink-500">
          <li>
            <Link href="/" className="hover:underline">
              Accueil
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li>
            <Link href="/ressources" className="hover:underline">
              Ressources
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-ink-900" aria-current="page">
            {r.titre}
          </li>
        </ol>
      </nav>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_300px]">
        <article>
          <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-ink-500">
            {r.tempsLecture ? <span>{r.tempsLecture} min de lecture</span> : null}
            {r.dateMaj && (
              <span>
                Mis à jour le{" "}
                <time dateTime={r.dateMaj}>
                  {new Date(r.dateMaj).toLocaleDateString("fr-FR")}
                </time>
              </span>
            )}
          </div>

          <h1 className="text-h1 mb-6 max-w-[24ch]">{r.titre}</h1>
          {r.chapo && <p className="prose-col text-body-lg mb-12">{r.chapo}</p>}

          <ContenuMdx source={corps} />

          <section className="prose-col mt-14 rounded-bloc border border-line border-l-4 border-l-brand-500 bg-brand-50 p-7">
            <h2 className="text-h3 mb-2">Un projet sur ce sujet ?</h2>
            <p className="mb-5 text-[15px]">
              Le diagnostic initial permet de vous donner une échéance ferme dès les
              premières semaines.
            </p>
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-3 font-semibold text-white transition hover:bg-brand-800"
            >
              Demander un devis
            </Link>
          </section>
        </article>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          {normes.length > 0 && (
            <div className="mb-6 rounded-card border border-line p-6">
              <h2 className="text-h3 mb-4">Normes concernées</h2>
              <ul className="space-y-3 text-[15px]">
                {normes.map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={`/normes/${n.slug}`}
                      className="font-semibold text-brand-700 hover:underline"
                    >
                      {n.code}
                    </Link>
                    <span className="block text-sm text-ink-500">{n.intitule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {autres.filter((x) => x.slug !== slug).length > 0 && (
            <div className="rounded-card border border-line p-6">
              <h2 className="text-h3 mb-4">Autres ressources</h2>
              <ul className="space-y-3 text-[15px]">
                {autres
                  .filter((x) => x.slug !== slug)
                  .slice(0, 4)
                  .map((x) => (
                    <li key={x.slug}>
                      <Link
                        href={`/ressources/${x.slug}`}
                        className="text-brand-700 hover:underline"
                      >
                        {x.titre}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
