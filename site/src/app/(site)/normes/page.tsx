import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Bibliotheque from "@/components/Bibliotheque";
import { getNormes } from "@/lib/content";

/**
 * Visuel de chaque norme. Photographies sous licence Pexels : usage commercial
 * autorisé, sans attribution. Le fichier porte le slug de la norme - une norme
 * ajoutée au CMS sans image retombe sur un aplat, jamais sur une image cassée.
 */
const VISUELS: Record<string, string> = {
  "iso-9001": "/photos/normes/iso-9001.jpg",
  "iso-14001": "/photos/normes/iso-14001.jpg",
  "iso-45001": "/photos/normes/iso-45001.jpg",
  "iso-22000": "/photos/normes/iso-22000.jpg",
  "iso-50001": "/photos/normes/iso-50001.jpg",
  "iso-22716": "/photos/normes/iso-22716.jpg",
  "iso-18295": "/photos/normes/iso-18295.jpg",
  "iso-37001": "/photos/normes/iso-37001.jpg",
  rse: "/photos/normes/rse.jpg",
};

export const metadata: Metadata = {
  title: "Normes et référentiels accompagnés en Tunisie",
  description:
    "Accompagnement à la certification ISO 9001, 14001, 45001, 22000, 50001, 22716, 18295, 37001 et démarche RSE ISO 26000. Cabinet tunisien depuis 2009.",
};

export default async function NormesPage() {
  const normes = await getNormes();

  return (
    <>
      <section className="border-b border-line bg-surface-2 py-14 md:py-20">
        <div className="container-page">
          <p className="mb-3 text-sm font-semibold tracking-wider text-brand-700 uppercase">
            Normes
          </p>
          <h1 className="text-h1 md:text-display mb-5 max-w-[38ch] text-balance">
            Les référentiels sur lesquels nous vous accompagnons
          </h1>
          <p className="prose-col text-body-lg">
            Du diagnostic initial jusqu&apos;à l&apos;audit de certification, avec la même
            démarche en cinq étapes quel que soit le référentiel.
          </p>
        </div>
      </section>

      {/* Entrée en rayon : neuf reliures manipulables. La liste ci-dessous
          reste la source complète - l'étagère ne porte que le code et
          l'intitulé, et disparaît sous lg. */}
      <section className="border-b border-line bg-surface-2 pt-6 pb-12">
        <Bibliotheque
          normes={normes.map((n) => ({
            slug: n.slug,
            code: n.code,
            intitule: n.intitule,
            phare: n.phare,
          }))}
        />
      </section>

      <section className="container-page py-12 md:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {normes.map((n) => {
            const visuel = VISUELS[n.slug];
            return (
              <li key={n.slug}>
                <article className="group relative overflow-hidden rounded-card">
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-encre">
                    {visuel && (
                      <Image
                        src={visuel}
                        alt=""
                        aria-hidden
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    )}

                    {/* Voile bas : le code est en réserve sur la photographie,
                        dont la luminance varie d'une image à l'autre. */}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-[#03150Ee6] via-[#03150E4d] to-transparent"
                    />

                    {n.phare && (
                      <span className="absolute top-3 left-3 rounded-full bg-brand-500 px-2.5 py-1 text-[11px] font-semibold text-brand-encre">
                        Expertise rare
                      </span>
                    )}

                    {/* Le code domine : c'est « ISO 9001 » que les visiteurs
                        cherchent et reconnaissent, pas sa traduction. */}
                    <span className="absolute bottom-4 left-5 text-[1.75rem] leading-none font-bold tracking-tight text-white">
                      {n.code}
                    </span>
                  </div>

                  <h2 className="bg-surface-3 px-5 py-4 text-[15px] leading-snug font-medium text-ink-900 transition group-hover:bg-brand-50">
                    <Link
                      href={`/normes/${n.slug}`}
                      className="after:absolute after:inset-0"
                    >
                      {n.intitule}
                    </Link>
                  </h2>
                </article>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
