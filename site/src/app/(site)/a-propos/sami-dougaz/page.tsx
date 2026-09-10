import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getNormes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sami Dougaz - auditeur et consultant certifié ISO",
  description:
    "Sami Dougaz, fondateur de Dougaz Multi Conseils : auditeur, consultant et formateur certifié, accompagnant les organisations tunisiennes depuis 2009.",
  alternates: { canonical: "/a-propos/sami-dougaz" },
};

const ACCREDITATIONS = [
  {
    // ⚠️ Libellé volontairement générique depuis le 27/08/2026. La mention
    // « certifié AFAQ AFNOR » qui figurait ici était inexacte. Les registres
    // réellement détenus sont IRCA et ICA ; l'intitulé exact et les numéros
    // d'enregistrement restent à fournir par le cabinet avant mise en ligne.
    titre: "Auditeur et consultant certifié",
    detail:
      "Certification portant sur la personne : elle atteste des compétences d'audit et de conseil sur les systèmes de management.",
  },
  {
    titre: "Centre de formation certifié",
    detail:
      "Certification portant sur le cabinet : elle l'habilite à délivrer des attestations aux personnes formées.",
  },
];

export default async function SamiDougazPage() {
  const normes = await getNormes();

  // JSON-LD Person avec les accréditations : c'est le signal d'expertise que
  // les moteurs et les réponses génératives exploitent (backlog E7-05).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sami Dougaz",
    jobTitle: "Fondateur, auditeur et formateur",
    worksFor: {
      "@type": "Organization",
      name: "Dougaz Multi Conseils",
      url: SITE,
    },
    knowsAbout: normes.map((n) => `${n.code} - ${n.intitule}`),
    hasCredential: ACCREDITATIONS.map((a) => ({
      "@type": "EducationalOccupationalCredential",
      name: a.titre,
    })),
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
            <Link href="/a-propos" className="hover:underline">
              Le cabinet
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-ink-900" aria-current="page">
            Sami Dougaz
          </li>
        </ol>
      </nav>

      <div className="container-page grid gap-14 py-14 md:py-20 lg:grid-cols-[340px_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-bloc bg-surface-2">
            <Image
              src="/sami-dougaz.jpg"
              alt="Sami Dougaz, fondateur de Dougaz Multi Conseils"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 340px"
              className="object-cover"
            />
          </div>
          <div className="mt-6 rounded-card bg-surface-2 p-6">
            <p className="mb-4 text-[15px]">
              Un premier échange de 30 minutes suffit à cadrer votre besoin.
            </p>
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Réserver un RDV
            </Link>
          </div>
        </div>

        <article>
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            L&apos;expert
          </p>
          <h1 className="text-h1 mb-2">Sami Dougaz</h1>
          <p className="text-body-lg mb-10 text-brand-700">
            Fondateur, auditeur et formateur
          </p>

          <p className="prose-col text-body-lg mb-10">
            Un grand cabinet vous coûtera plus cher. Un consultant indépendant
            n&apos;aura pas les accréditations. Dougaz Multi Conseils réunit les deux
            depuis 2009 : la reconnaissance d&apos;un auditeur accrédité, au tarif
            d&apos;un cabinet à taille humaine.
          </p>

          <section className="mb-12">
            <h2 className="text-h2 mb-6">Accréditations</h2>
            <ul className="space-y-4">
              {ACCREDITATIONS.map((a) => (
                <li
                  key={a.titre}
                  className="rounded-card border border-line bg-surface-2 p-6"
                >
                  <h3 className="mb-1.5 font-semibold text-ink-900">{a.titre}</h3>
                  <p className="text-[15px]">{a.detail}</p>
                </li>
              ))}
            </ul>
            {/* TODO E7-04 : ajouter les justificatifs numérisés une fois fournis. */}
          </section>

          <section className="mb-12">
            <h2 className="text-h2 mb-3">Référentiels couverts</h2>
            <p className="prose-col mb-6">
              De la qualité aux normes que peu de cabinets tunisiens pratiquent - cosmétiques, relation client, anti-corruption.
            </p>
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

          <section className="rounded-bloc bg-surface-2 p-8">
            <h2 className="text-h3 mb-3">Intervenir dans votre organisation</h2>
            <p className="prose-col mb-6 text-[15px]">
              Accompagnement à la certification, audit à blanc, audit interne
              externalisé ou formation de vos équipes.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/devis"
                className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Demander un devis
              </Link>
              <Link
                href="/formations"
                className="inline-flex items-center gap-2 rounded-full border border-ink-900/20 px-5 py-2.5 text-sm font-medium text-ink-900 transition hover:border-ink-900/45"
              >
                Voir les formations
              </Link>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}
