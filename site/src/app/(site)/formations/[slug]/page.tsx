import { SITE } from "@/lib/site";
import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getFormation,
  getFormations,
  getSessionsDeFormation,
  MODALITE_LABEL,
  type Modalite,
} from "@/lib/content";
import ReferentielSelector from "@/components/ReferentielSelector";
import SessionsFormation from "@/components/SessionsFormation";

/** Types de fichiers attendus, nommés comme le lecteur les reconnaît. */
const TYPES: Record<string, string> = {
  pdf: "PDF",
  xlsx: "Excel",
  xls: "Excel",
  csv: "CSV",
  doc: "Word",
  docx: "Word",
};

/**
 * Décrit le programme téléversé : son type réel et son poids.
 *
 * Le libellé suit ce que le client a effectivement déposé, il ne le présume
 * pas : un bouton annonçant « PDF » qui délivre un tableur est un défaut de
 * confiance, et le champ CMS accepte les deux.
 *
 * Renvoie `null` si le fichier est introuvable - il a pu être retiré du dépôt
 * sans que la fiche soit mise à jour. Mieux vaut ne rien afficher qu'un lien
 * mort. La lecture disque a lieu au moment de la génération statique, où
 * `public/` est présent en entier.
 */
async function decrireProgramme(cheminPublic: string) {
  const ext = (cheminPublic.split(".").pop() ?? "").toLowerCase();
  try {
    const { size } = await fs.stat(
      path.join(process.cwd(), "public", cheminPublic),
    );
    return {
      type: TYPES[ext] ?? ext.toUpperCase(),
      poids:
        size < 1024 * 1024
          ? `${Math.max(1, Math.round(size / 1024))} ko`
          : `${(size / 1024 / 1024).toFixed(1)} Mo`,
    };
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  const formations = await getFormations();
  return formations.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = await getFormation(slug);
  if (!f) return {};
  return {
    // `absolute` : le champ SEO du CMS est un titre complet. Sans cela, le gabarit
    // « %s | DMC » du layout ajouterait un second suffixe aux titres qui en ont déjà un.
    title: f.seo.metaTitle
      ? { absolute: f.seo.metaTitle }
      : `${f.titre} | DMC`,
    description: f.seo.metaDescription || f.resume,
    alternates: { canonical: `/formations/${slug}` },
  };
}

export default async function FichePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = await getFormation(slug);
  if (!f) notFound();

  const [toutes, sessions] = await Promise.all([
    getFormations(),
    getSessionsDeFormation(slug),
  ]);
  const liees = f.formationsLiees
    .map((s) => toutes.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const programme = f.programmeCnfcpp
    ? await decrireProgramme(f.programmeCnfcpp)
    : null;

  // JSON-LD Course - backlog E10-14
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: f.titre,
    description: f.resume,
    provider: {
      "@type": "Organization",
      name: "Dougaz Multi Conseils",
      url: SITE,
    },
    inLanguage: "fr",
    teaches: [...f.objectifs],
    coursePrerequisites: f.prerequis,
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
            <Link href="/formations" className="hover:underline">
              Formations
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-ink-900" aria-current="page">
            {f.titreCourt}
          </li>
        </ol>
      </nav>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        <article>
          <p className="mb-3 text-sm font-semibold tracking-wider text-brand-700 uppercase">
            {f.domaine}
          </p>
          <h1 className="text-h1 mb-5">{f.titre}</h1>
          <p className="prose-col text-body-lg mb-10">{f.resume}</p>

          {f.referentiels.length > 0 && (
            <ReferentielSelector referentiels={[...f.referentiels]} />
          )}

          <section className="mb-10">
            <h2 className="text-h2 mb-4">Objectifs pédagogiques</h2>
            <ul className="prose-col space-y-2">
              {f.objectifs.map((o) => (
                <li key={o} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                  />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-h3 mb-3">Public concerné</h2>
              <ul className="space-y-1.5 text-[15px]">
                {f.public.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-h3 mb-3">Prérequis</h2>
              <p className="text-[15px]">{f.prerequis}</p>
            </div>
          </section>

          {/* N'apparaît que si le client a planifié une session dans le CMS */}
          <SessionsFormation sessions={sessions} slugFormation={slug} />

          <section className="mb-10">
            <h2 className="text-h2 mb-5">Programme détaillé</h2>
            <ol className="space-y-3">
              {f.programme.map((m, i) => (
                <li
                  key={m}
                  className="flex gap-4 rounded-card border border-line bg-surface-2 px-5 py-4"
                >
                  <span className="shrink-0 text-sm font-bold text-brand-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px]">{m}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mb-10">
            <h2 className="text-h3 mb-3">Sanction de la formation</h2>
            <p className="prose-col text-[15px]">{f.attestation}</p>
          </section>

          {/* Passerelle formation → conseil : cœur du modèle d'acquisition (Q14) */}
          {f.normeLiee.href && (
            <section className="rounded-card border border-line bg-brand-50 p-6">
              <h2 className="text-h3 mb-2">Aller plus loin que la formation</h2>
              <p className="prose-col mb-4 text-[15px]">
                Cette formation prépare à la mise en œuvre de{" "}
                <strong className="text-ink-900">{f.normeLiee.code}</strong>. Si votre
                organisation vise la certification, nous vous accompagnons du diagnostic
                initial jusqu&apos;à l&apos;audit de certification.
              </p>
              <Link
                href={f.normeLiee.href}
                className="inline-block font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800"
              >
                {f.normeLiee.label} →
              </Link>
            </section>
          )}
        </article>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-card border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(11,34,57,0.06)]">
            <dl className="mb-6 space-y-4">
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-sm text-ink-500">Durée</dt>
                <dd className="font-semibold text-ink-900">
                  {f.dureeJours} jour{f.dureeJours > 1 ? "s" : ""} ({f.dureeHeures} h)
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-sm text-ink-500">Modalités</dt>
                <dd className="text-right text-sm font-medium text-ink-900">
                  {f.modalites.map((m) => MODALITE_LABEL[m as Modalite]).join(", ")}
                </dd>
              </div>
              {/* Le tarif ne s'affiche que si le client le renseigne dans le CMS */}
              {typeof f.prix === "number" && (
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-sm text-ink-500">Tarif</dt>
                  <dd className="font-semibold text-ink-900">{f.prix} TND HT</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-sm text-ink-500">Formateur</dt>
                <dd className="text-right text-sm font-medium text-ink-900">
                  Consultant-formateur
                  <br />
                  certifié
                </dd>
              </div>
            </dl>

            {/* Le libellé suit la réalité : on ne propose l'inscription que si
                une session existe, sinon c'est une demande intra ou sur mesure. */}
            <Link
              href={
                sessions.length > 0
                  ? `/inscription?session=${sessions[0].slug}&formation=${slug}`
                  : `/devis?formation=${slug}`
              }
              className="mb-3 block rounded-btn bg-brand-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-brand-800"
            >
              {sessions.length > 0
                ? "S'inscrire à une session"
                : "Demander cette formation"}
            </Link>
            <a
              href="tel:+21628701729"
              className="block rounded-btn border border-line px-4 py-3 text-center font-medium text-ink-900 transition hover:border-ink-300"
            >
              +216 28 701 729
            </a>
          </div>

          {liees.length > 0 && (
            <div className="mt-6 rounded-card border border-line p-6">
              <h2 className="text-h3 mb-4">Formations liées</h2>
              <ul className="space-y-3 text-[15px]">
                {liees.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`/formations/${l.slug}`}
                      className="text-brand-700 hover:underline"
                    >
                      {l.titreCourt}
                    </Link>
                    <span className="block text-sm text-ink-300">
                      {l.dureeJours} j · {l.domaine}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Le programme au format CNFCPP est ce que l'entreprise cliente
              présente pour faire valoir la formation auprès du fonds de
              formation - autrement dit pour s'en faire rembourser une part.
              C'est un argument de vente, pas une pièce jointe anodine.
              Le bloc n'existe que si un fichier a réellement été téléversé et
              qu'il est lisible sur le disque : voir decrireProgramme(). */}
          {programme && f.programmeCnfcpp && (
            <div className="mt-6 rounded-card border border-line p-6">
              <h2 className="text-h3 mb-2">Programme de formation</h2>
              <p className="mb-4 text-sm text-ink-300">
                Au format CNFCPP, à joindre à votre dossier de prise en charge.
              </p>
              <a
                href={f.programmeCnfcpp}
                download
                className="block rounded-btn border border-brand-700 px-4 py-3 text-center font-semibold text-brand-700 transition hover:bg-brand-700 hover:text-white"
              >
                Télécharger
                {/* Type et poids annoncés : on ne fait pas cliquer à l'aveugle,
                    et c'est le fichier réel qui parle, pas une supposition. */}
                <span className="block text-xs font-normal opacity-80">
                  {programme.type} · {programme.poids}
                </span>
              </a>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
