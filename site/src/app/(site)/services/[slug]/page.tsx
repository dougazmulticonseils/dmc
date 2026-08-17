import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import { getNormes, getFormations } from "@/lib/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const [normes, formations] = await Promise.all([getNormes(), getFormations()]);
  const autres = services.filter((x) => x.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.titre,
    description: s.resume,
    areaServed: { "@type": "Country", name: "Tunisie" },
    provider: {
      "@type": "Organization",
      name: "Dougaz Multi Conseils",
      url: "https://dougaz-conseils.tn",
    },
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
            <Link href="/services" className="hover:underline">
              Services
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-ink-900" aria-current="page">
            {s.titreCourt}
          </li>
        </ol>
      </nav>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        <article>
          <h1 className="text-h1 mb-5">{s.titre}</h1>
          <p className="prose-col text-body-lg mb-12">{s.accroche}</p>

          <section className="mb-12">
            <h2 className="text-h2 mb-6">Ce que nous faisons</h2>
            <ul className="space-y-4">
              {s.prestations.map((p) => (
                <li
                  key={p.titre}
                  className="rounded-card bg-surface-2 px-6 py-5"
                >
                  <h3 className="mb-1.5 font-semibold text-ink-900">{p.titre}</h3>
                  <p className="text-[15px]">{p.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-h2 mb-5">Pour qui</h2>
            <ul className="prose-col space-y-2.5">
              {s.pourQui.map((p) => (
                <li key={p} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          {slug === "formation" && (
            <section className="mb-12">
              <h2 className="text-h2 mb-5">Le catalogue</h2>
              <p className="prose-col mb-6">
                {formations.length} formations réparties sur {normes.length}{" "}
                référentiels, en inter-entreprises, en intra ou sur mesure.
              </p>
              <Link
                href="/formations"
                className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Voir les {formations.length} formations
              </Link>
            </section>
          )}

          <section className="mb-12">
            <h2 className="text-h2 mb-5">Référentiels concernés</h2>
            <ul className="flex flex-wrap gap-2">
              {normes.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/normes/${n.slug}`}
                    className="inline-block rounded-full border border-line bg-surface-2 px-4 py-2 text-sm transition hover:border-brand-700 hover:bg-brand-50"
                  >
                    {n.code}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-bloc border border-line border-l-4 border-l-brand-500 bg-brand-50 p-7">
            <h2 className="text-h3 mb-2">Un projet sur ce périmètre ?</h2>
            <p className="prose-col mb-5 text-[15px]">
              Décrivez-nous votre situation et l&apos;échéance visée. Le diagnostic
              initial permet de vous donner une date ferme dès les premières semaines.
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
          <div className="rounded-card border border-line p-6">
            <h2 className="text-h3 mb-4">Nos autres services</h2>
            <ul className="space-y-3 text-[15px]">
              {autres.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/services/${a.slug}`}
                    className="font-medium text-brand-700 hover:underline"
                  >
                    {a.titreCourt}
                  </Link>
                  <span className="block text-sm text-ink-300">{a.resume}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
