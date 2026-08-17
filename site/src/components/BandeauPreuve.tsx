import Image from "next/image";

/**
 * Bandeau de logos clients en défilement continu.
 *
 * Format repris de la référence Mistral : bande claire pleine largeur juste sous le
 * hero, logos discrets, aucun titre. Il doit se remarquer au deuxième regard, pas
 * capter l'attention.
 *
 * ⚠️ AVANT MISE EN LIGNE (backlog E12-10 / E19-08)
 *   1. Obtenir l'accord écrit de chaque client cité.
 *   2. Remplacer `draxlmaier.webp` : le fichier fourni porte le filigrane « cleanpng »
 *      incrusté dans les zones transparentes. Demander le logo officiel au client ou
 *      au kit presse de la marque.
 *
 * Traitement : niveaux de gris au repos, couleur au survol. Cinq logos aux chartes très
 * différentes (jaune, vert, brun, bleu) formeraient sinon un patchwork.
 */

export interface LogoClient {
  nom: string;
  src: string;
  /** Hauteur d'affichage - normalise le poids optique, les ratios sont très inégaux. */
  hauteur: string;
}

const CLIENTS: LogoClient[] = [
  { nom: "Poulina Group Holding", src: "/clients/poulina.webp", hauteur: "h-16" },
  { nom: "DRÄXLMAIER", src: "/clients/draxlmaier.webp", hauteur: "h-11" },
  { nom: "ADWYA", src: "/clients/adwya.png", hauteur: "h-14" },
  { nom: "AE Solar", src: "/clients/ae-solar.png", hauteur: "h-20" },
  { nom: "Barista's", src: "/clients/baristas.png", hauteur: "h-20" },
];

/** Durée d'un cycle complet. Très lent volontairement. */
const DUREE_CYCLE = "240s";

export default function BandeauPreuve({
  logos = CLIENTS,
}: {
  logos?: LogoClient[];
}) {
  // La piste est dupliquée : la seconde moitié prend le relais quand la première sort.
  const piste = [...logos, ...logos, ...logos];

  return (
    <section
      aria-label="Ils nous font confiance"
      className="border-y border-line bg-surface-2 py-12 md:py-14"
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
              aria-hidden={i >= logos.length}
              className="flex w-40 shrink-0 items-center justify-center md:w-52"
            >
              <Image
                src={l.src}
                alt={i >= logos.length ? "" : l.nom}
                width={300}
                height={160}
                /* mix-blend-multiply : deux logos ont un fond blanc opaque et non
                   transparent, qui dessinait un rectangle sur la bande grise. */
                className={`${l.hauteur} w-auto max-w-full object-contain mix-blend-multiply grayscale transition duration-500 hover:grayscale-0`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
