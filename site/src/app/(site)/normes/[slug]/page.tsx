import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNorme, getNormes, getFormations } from "@/lib/content";

export async function generateStaticParams() {
  const normes = await getNormes();
  return normes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = await getNorme(slug);
  if (!n) return {};
  return {
    title: n.seo.metaTitle ? { absolute: n.seo.metaTitle } : `${n.titre} | DMC`,
    description: n.seo.metaDescription || n.resume,
    alternates: { canonical: `/normes/${slug}` },
    robots: n.brouillon ? { index: false, follow: false } : undefined,
  };
}

export default async function NormePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = await getNorme(slug);
  if (!n) notFound();

  const [toutesFormations, toutesNormes] = await Promise.all([
    getFormations(),
    getNormes(),
  ]);
  const formations = n.formationsLiees
    .map((s) => toutesFormations.find((f) => f.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  /**
   * Voisines proposées en fin de colonne : fenêtre glissante et circulaire.
   *
   * Auparavant : `toutesNormes.filter(…).slice(0, 3)`. Toutes les fiches
   * renvoyaient donc vers les trois premières de la liste, et les autres ne
   * recevaient aucun lien de leurs sœurs. À neuf normes le défaut restait
   * discret ; à quatorze, onze pages seraient devenues orphelines du maillage
   * latéral - exactement ce que ce bloc est censé empêcher.
   *
   * En partant de la suivante et en bouclant, chaque norme est citée par
   * exactement trois autres : la distribution est parfaitement égale, et
   * déterministe, donc identique pour un robot d'indexation et pour un
   * visiteur.
   */
  const rang = toutesNormes.findIndex((x) => x.slug === slug);
  const combien = Math.min(3, toutesNormes.length - 1);
  const autres = Array.from(
    { length: Math.max(0, combien) },
    (_, k) => toutesNormes[(rang + 1 + k) % toutesNormes.length],
  );

  const faqUtiles = n.faq.filter((q) => q.question && q.reponse);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: n.titre,
      serviceType: `Accompagnement ${n.code}`,
      description: n.resume,
      areaServed: { "@type": "Country", name: "Tunisie" },
      provider: {
        "@type": "Organization",
        name: "Dougaz Multi Conseils",
        url: SITE,
      },
    },
    faqUtiles.length > 0 && {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqUtiles.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.reponse },
      })),
    },
  ].filter(Boolean);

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
            <Link href="/normes" className="hover:underline">
              Normes
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="font-medium text-ink-900" aria-current="page">
            {n.code}
          </li>
        </ol>
      </nav>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        <article>
          <p className="mb-3 text-sm font-semibold tracking-wider text-brand-700 uppercase">
            {n.code} · {n.intitule}
          </p>
          <h1 className="text-h1 mb-5">{n.titre}</h1>
          {/* L'encadré ci-dessous fournit sa propre respiration : sans lui,
              l'accroche doit reprendre l'écart d'origine. */}
          <p
            className={`prose-col text-body-lg ${
              n.regime !== "certification" ? "mb-8" : "mb-12"
            }`}
          >
            {n.accroche}
          </p>

          {/* Dire tout de suite qu'une norme ne se certifie pas, plutôt que de
              laisser le visiteur le découvrir en fin de parcours commercial.
              Un cabinet qui vend de la conformité ne peut pas se permettre de
              laisser croire à un certificat qui n'existe pas - et l'annoncer
              franchement vaut argument : nous en appliquons les lignes
              directrices, ce que beaucoup ne savent pas faire.
              Encadré neutre et non alarmant : c'est une précision, pas une
              mise en garde. */}
          {n.regime !== "certification" && (
            <aside className="mb-12 rounded-card border border-line bg-surface-2 p-6">
              <p className="mb-1.5 text-sm font-semibold text-ink-900">
                {n.regime === "verification"
                  ? `${n.code} ne délivre pas de certificat`
                  : `${n.code} n'est pas une norme certifiable`}
              </p>
              <p className="prose-col text-[15px] text-ink-500">
                {n.regimeNote ||
                  (n.regime === "verification"
                    ? "Cette norme donne lieu à une vérification par une tierce partie, et non à une certification. Nous accompagnons la démarche et préparons cette vérification."
                    : "Cette norme énonce des lignes directrices : aucun organisme ne délivre de certificat sur son fondement. Nous accompagnons la mise en œuvre de ses recommandations.")}
              </p>
            </aside>
          )}

          {n.definition && (
            <section className="mb-10">
              <h2 className="text-h2 mb-4">Qu&apos;est-ce que {n.code} ?</h2>
              <p className="prose-col">{n.definition}</p>
            </section>
          )}

          {n.pourQui && (
            <section className="mb-10">
              <h2 className="text-h2 mb-4">Qui est concerné en Tunisie ?</h2>
              <p className="prose-col mb-5">{n.pourQui}</p>
              {n.secteurs.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {n.secteurs.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-sm"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {n.benefices.length > 0 && (
            <section className="mb-10">
              <h2 className="text-h2 mb-4">Ce que la démarche vous apporte</h2>
              <ul className="prose-col space-y-2.5">
                {n.benefices.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Le paysage autour d'une norme - labels nationaux, dispositifs de
              notation, référentiels voisins - est illisible pour un visiteur
              qui découvre le sujet. On le pose ici en disant à chaque fois ce
              qui s'obtient réellement : un certificat, une évaluation ou une
              simple vérification. */}
          {n.associes.length > 0 && (
            <section className="mb-10">
              <h2 className="text-h2 mb-4">Labels et référentiels associés</h2>
              <ul className="space-y-4">
                {n.associes.map((a) => (
                  <li
                    key={a.nom}
                    className="rounded-card border border-line p-5"
                  >
                    <p className="font-semibold text-ink-900">{a.nom}</p>
                    {a.organisme && (
                      <p className="mt-0.5 text-sm text-brand-700">
                        {a.organisme}
                      </p>
                    )}
                    {a.detail && (
                      <p className="prose-col mt-2 text-[15px] text-ink-500">
                        {a.detail}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {n.demarche.length > 0 && (
            <section className="mb-10">
              <h2 className="text-h2 mb-2">Notre démarche en {n.demarche.length} étapes</h2>
              <p className="prose-col mb-6 text-ink-500">
                La même méthode quel que soit le référentiel - c&apos;est l&apos;expérience
                de plus de 100 accompagnements qui la structure.
              </p>
              <ol className="space-y-3">
                {n.demarche.map((e, i) => (
                  <li
                    key={e.etape}
                    className="flex gap-4 rounded-card border border-line bg-surface-2 px-5 py-4"
                  >
                    <span className="shrink-0 text-sm font-bold text-brand-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-ink-900">{e.etape}</h3>
                      <p className="text-[15px]">{e.description}</p>
                      {e.duree && (
                        <p className="mt-1 text-sm font-medium text-brand-700">
                          {e.duree}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Sections masquées tant que Sami ne les a pas renseignées dans le CMS */}
          {(n.dureeIndicative || n.coutIndicatif) && (
            <section className="mb-10">
              <h2 className="text-h2 mb-4">Combien de temps ? Combien ça coûte ?</h2>
              <dl className="prose-col space-y-3">
                {n.dureeIndicative && (
                  <div>
                    <dt className="font-semibold text-ink-900">Durée indicative</dt>
                    <dd>{n.dureeIndicative}</dd>
                  </div>
                )}
                {n.coutIndicatif && (
                  <div>
                    <dt className="font-semibold text-ink-900">Coût indicatif</dt>
                    <dd>{n.coutIndicatif}</dd>
                  </div>
                )}
              </dl>
            </section>
          )}

          {n.financements && (
            <section className="mb-10">
              <h2 className="text-h2 mb-4">Financements et programmes d&apos;appui</h2>
              <p className="prose-col">{n.financements}</p>
            </section>
          )}

          {formations.length > 0 && (
            <section className="mb-10">
              <h2 className="text-h2 mb-5">Formations associées</h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {formations.map((f) => (
                  <li
                    key={f.slug}
                    className="group relative rounded-card border border-line p-5 transition hover:border-ink-300"
                  >
                    <h3 className="mb-1 leading-snug font-semibold text-ink-900">
                      <Link
                        href={`/formations/${f.slug}`}
                        className="after:absolute after:inset-0 group-hover:text-brand-800"
                      >
                        {f.titreCourt}
                      </Link>
                    </h3>
                    <p className="text-sm text-ink-500">
                      {f.dureeJours} jour{f.dureeJours > 1 ? "s" : ""} · {f.dureeHeures} h
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {faqUtiles.length > 0 && (
            <section className="mb-10">
              <h2 className="text-h2 mb-5">Questions fréquentes</h2>
              <div className="space-y-3">
                {faqUtiles.map((q) => (
                  <details
                    key={q.question}
                    open
                    className="rounded-card border border-line px-5 py-4"
                  >
                    <summary className="cursor-pointer font-semibold text-ink-900">
                      {q.question}
                    </summary>
                    <p className="prose-col mt-3 text-[15px]">{q.reponse}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Deux portes d'entrée plutôt qu'une. L'audit et l'évaluation
              constituent une mission à part entière - un audit à blanc, un
              audit interne externalisé - et pas seulement une étape d'un
              accompagnement. Confondus dans un unique « demander un devis »,
              ils restaient invisibles depuis les pages de normes, qui sont
              pourtant le premier point d'entrée des visiteurs.
              Chaque lien pré-règle le formulaire : le prospect arrive sur la
              bonne nature de prestation, avec sa norme déjà cochée. */}
          <section className="rounded-card border border-line bg-brand-50 p-6">
            <h2 className="text-h3 mb-2">Un projet {n.code} ?</h2>
            <p className="prose-col mb-5 text-[15px]">
              Décrivez-nous votre situation et l&apos;échéance visée. Le diagnostic initial
              permet de vous donner une date ferme dès les premières semaines.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/devis?norme=${slug}`}
                className="inline-block rounded-btn bg-brand-700 px-5 py-3 font-semibold text-white transition hover:bg-brand-800"
              >
                Devis accompagnement
              </Link>
              <Link
                href={`/devis?norme=${slug}&prestation=audit`}
                className="inline-block rounded-btn border border-brand-700 bg-surface px-5 py-3 font-semibold text-brand-700 transition hover:bg-brand-700 hover:text-white"
              >
                Devis audit et évaluation
              </Link>
            </div>
          </section>
        </article>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-h3 mb-4">Parler de votre projet</h2>
            <p className="mb-5 text-[15px]">
              Un échange de 20 minutes suffit à cadrer le besoin et l&apos;échéance.
            </p>
            <Link
              href={`/devis?norme=${slug}`}
              className="mb-3 block rounded-btn bg-brand-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-brand-800"
            >
              Demander un devis
            </Link>
            <a
              href="tel:+21628701729"
              className="block rounded-btn border border-line px-4 py-3 text-center font-medium text-ink-900 transition hover:border-ink-300"
            >
              +216 28 701 729
            </a>
          </div>

          {autres.length > 0 && (
            <div className="mt-6 rounded-card border border-line p-6">
              <h2 className="text-h3 mb-4">À consulter également</h2>
              <ul className="space-y-3 text-[15px]">
                {autres.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/normes/${a.slug}`}
                      className="text-brand-700 hover:underline"
                    >
                      {a.code}
                    </Link>
                    <span className="block text-sm text-ink-300">{a.intitule}</span>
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
