import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContenuMdx from "@/components/ContenuMdx";
import { getArticles } from "@/lib/content";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = (await getArticles()).find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.seo?.metaTitle ? { absolute: a.seo.metaTitle } : a.titre,
    description: a.seo?.metaDescription || a.chapo || undefined,
    alternates: { canonical: `/actualites/${slug}` },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = await getArticles();
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  const autres = articles.filter((x) => x.slug !== slug).slice(0, 3);

  // `corps` est une fonction du reader Keystatic, pas une chaîne : le MDX n'est
  // lu sur le disque que si la page est réellement rendue.
  const corps = await a.corps();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titre,
    description: a.chapo ?? "",
    datePublished: a.date ?? undefined,
    author: { "@type": "Organization", name: "Dougaz Multi Conseils" },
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
            <Link href="/actualites" className="hover:underline">
              Actualités
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-ink-900" aria-current="page">
            {a.titre}
          </li>
        </ol>
      </nav>

      <article className="container-page py-12 md:py-16">
        {a.date && (
          <time dateTime={a.date} className="mb-4 block text-sm text-ink-300">
            {new Date(a.date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        )}
        <h1 className="text-h1 mb-6 max-w-[22ch]">{a.titre}</h1>
        {a.chapo && <p className="prose-col text-body-lg mb-10">{a.chapo}</p>}

        {/* Corps rédigé dans le CMS. Même composant que les ressources : la mise
            en forme est portée par le site, le client ne saisit que du texte. */}
        <ContenuMdx source={corps} />

        <div className="prose-col mt-12 rounded-bloc border border-line border-l-4 border-l-brand-500 bg-brand-50 p-7">
          <h2 className="text-h3 mb-2">Une question sur ce sujet ?</h2>
          <p className="mb-5 text-[15px]">
            Nous répondons sous 48 heures ouvrées.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Nous écrire
          </Link>
        </div>

        {autres.length > 0 && (
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="text-h3 mb-5">À lire également</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {autres.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/actualites/${x.slug}`}
                    className="font-medium text-brand-700 hover:underline"
                  >
                    {x.titre}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
