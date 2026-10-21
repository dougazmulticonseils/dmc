import Image from "next/image";
import type { CSSProperties } from "react";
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
 * ⚠️ Il existe un plancher. À 300 s la piste avançait de 8 px par seconde :
 * l'animation tournait, mais le mouvement passait sous le seuil de perception
 * et le bandeau paraissait figé. Ralentir n'est pas toujours affiner.
 *
 * 95 s donne environ 25 px/s sur la piste actuelle - assez lent pour ne pas
 * happer le regard, assez vivant pour qu'on voie que ça bouge.
 *
 * La piste mesurant 2 376 px par copie, toute modification du nombre de logos
 * change la vitesse perçue : c'est la durée qui est fixe, pas l'allure.
 *
 * Cette valeur est posée en variable CSS (`--duree-defilement`) parce que
 * globals.css doit la redonner sous `prefers-reduced-motion`, où la règle
 * générale écrase toute durée d'animation. Une seule source, ici.
 */
const DUREE_CYCLE = "95s";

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
          style={
            {
              "--duree-defilement": DUREE_CYCLE,
              animation: "defilement var(--duree-defilement) linear infinite",
            } as CSSProperties
          }
        >
          {piste.map((l, i) => (
            <li
              key={i}
              /* Les deux copies de relais sont des doublons visuels : les
                 annoncer trois fois n'apprendrait rien à un lecteur d'écran. */
              aria-hidden={i >= logos.length}
              /* Hauteur figée, égale au `max-h` des logos : sans elle, une
                 vignette dont l'image n'est pas encore chargée mesure 0 et
                 surgit en entrant dans le cadre. Les copies de relais étant
                 hors écran, le cas est la règle, pas l'exception. */
              className="flex h-12 w-40 shrink-0 items-center justify-center md:h-14 md:w-52"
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
