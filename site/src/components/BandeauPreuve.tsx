import Image from "next/image";
import { CLIENTS_VEDETTES, type Reference } from "@/data/references";

/**
 * Bandeau de logos clients en défilement continu.
 *
 * Format repris de la référence Mistral : bande pleine largeur juste sous le
 * hero, logos discrets, aucun titre. Il doit se remarquer au deuxième regard,
 * pas capter l'attention.
 *
 * ── Deux contraintes dictées par les fichiers ─────────────────────────────
 *
 * **Fond blanc.** Aucun des logos fournis n'a de transparence : tous portent un
 * aplat blanc opaque. Posés sur une bande teintée, ils dessinaient des
 * rectangles. La bande est donc blanche, et `mix-blend-multiply` fait
 * disparaître ce qui reste de blanc dans chaque fichier.
 *
 * **Hauteur commune.** Les logos vont de 250 à 5 568 px de large, avec des
 * rapports très inégaux. Un `max-height` partagé et `object-contain` leur
 * donnent le même poids optique sans qu'il faille mesurer chacun.
 *
 * Niveaux de gris au repos, couleur au survol : neuf chartes très différentes
 * formeraient sinon un patchwork.
 */

/**
 * Durée d'un cycle, c'est-à-dire du défilement d'une copie de la piste.
 *
 * Très lent volontairement : à cette allure le mouvement se remarque au
 * deuxième regard, jamais au premier. Un bandeau qui défile vite attire l'œil
 * et le retient - exactement ce qu'on ne veut pas d'un élément de preuve placé
 * sous le hero.
 */
const DUREE_CYCLE = "300s";

export default function BandeauPreuve({
  logos = CLIENTS_VEDETTES,
}: {
  logos?: Reference[];
}) {
  // La piste est triplée : la suivante prend le relais quand la première sort.
  const piste = [...logos, ...logos, ...logos];

  return (
    <section
      aria-label="Ils nous font confiance"
      className="border-line bg-surface border-y py-12 md:py-14"
    >
      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
        }}
      >
        <ul
          className="defilement flex w-max items-center gap-10 pr-10 md:gap-14 md:pr-14"
          style={{ animation: `defilement ${DUREE_CYCLE} linear infinite` }}
        >
          {piste.map((l, i) => (
            <li
              key={i}
              /* Les deux copies de relais sont des doublons visuels : les
                 annoncer trois fois n'apprendrait rien à un lecteur d'écran. */
              aria-hidden={i >= logos.length}
              className="flex w-40 shrink-0 items-center justify-center md:w-52"
            >
              <Image
                src={l.logo}
                alt={i >= logos.length ? "" : l.nom}
                width={420}
                height={180}
                className="max-h-12 w-auto max-w-full object-contain mix-blend-multiply grayscale transition duration-500 hover:grayscale-0 md:max-h-14"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
