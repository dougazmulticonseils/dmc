import type { Metadata } from "next";
import CarteService, { type Motif } from "@/components/CarteService";
import { services } from "@/data/services";

/**
 * Habillage des quatre cartes. Séparé des données : `services.ts` porte le
 * contenu éditorial et alimente aussi les fiches détaillées, il n'a pas à
 * connaître la mise en scène de cette page.
 *
 * Le surtitre nomme le moment où l'on fait appel au service, pas la discipline.
 * Le visiteur n'arrive pas en cherchant du vocabulaire, il a une situation.
 */
const HABILLAGE: Record<
  string,
  { motif: Motif; surtitre: string; image: string }
> = {
  "conseil-accompagnement": {
    motif: "marches",
    surtitre: "Jusqu'à la certification",
    image: "/photos/services/conseil.jpg",
  },
  audit: {
    motif: "lames",
    surtitre: "Regard extérieur",
    image: "/photos/services/audit.jpg",
  },
  formation: {
    motif: "arcs",
    surtitre: "Montée en compétence",
    image: "/photos/services/formation.jpg",
  },
  "veille-normative": {
    motif: "strates",
    surtitre: "Anticipation",
    image: "/photos/services/veille.jpg",
  },
};

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Conseil et accompagnement à la certification, audit et évaluation, formation, veille normative. Cabinet tunisien de conseil et d'audit ISO depuis 2009.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-2 py-14 md:py-20">
        <div className="container-page">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            Services
          </p>
          <h1 className="text-h1 md:text-display mb-5 max-w-[38ch] text-balance">
            Quatre métiers, un même objet
          </h1>
          <p className="prose-col text-body-lg">
            Faire en sorte qu&apos;un système de management existe réellement dans
            l&apos;organisation - et pas seulement dans un classeur présenté le jour de
            l&apos;audit.
          </p>
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((s) => {
            // Sans habillage déclaré, la carte retombe sur un motif dessiné
            // plutôt que sur une image manquante.
            const h = HABILLAGE[s.slug] ?? {
              motif: "lames" as Motif,
              surtitre: "Service",
              image: undefined,
            };
            return (
              <li key={s.slug}>
                <CarteService
                  href={`/services/${s.slug}`}
                  surtitre={h.surtitre}
                  titre={s.titreCourt}
                  resume={s.resume}
                  motif={h.motif}
                  image={h.image}
                />
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
