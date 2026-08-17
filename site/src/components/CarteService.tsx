import Image from "next/image";
import Link from "next/link";
import { Fleche } from "./Bloc";

/**
 * Carte de service à fond visuel - rythme repris des cartes de renvoi BCG :
 * fond pleine surface, texte en réserve, action en pilule claire.
 *
 * Le fond est un motif vectoriel plutôt qu'une photographie. Les seules photos
 * disponibles sont des vues de salle de formation portant le filigrane d'un
 * client, et rien n'y évoque un audit ou une veille normative. Un motif dessiné
 * ne coûte aucun droit, aucun octet, et reste net à toute résolution.
 * `image` est là pour le jour où de vraies photographies seront fournies.
 *
 * Contraste : le texte est blanc sur des fonds dont la teinte la plus claire
 * reste sous 20 % de luminance, voile compris - au-delà de 10:1. La pilule
 * reprend le vert du logo avec du texte encre (6:1), là où le même vert avec du
 * texte blanc ne mesurerait que 2,4:1.
 */

export type Motif = "marches" | "lames" | "arcs" | "strates";

const FONDS: Record<Motif, { base: string; trait: string; clair: string }> = {
  marches: { base: "#04301E", trait: "#00BF63", clair: "#7FE8B4" },
  lames: { base: "#0B2239", trait: "#079BAD", clair: "#7FE8B4" },
  arcs: { base: "#005C30", trait: "#00BF63", clair: "#ECFBF3" },
  strates: { base: "#0B2239", trait: "#00A455", clair: "#7FE8B4" },
};

function MotifService({ motif }: { motif: Motif }) {
  const c = FONDS[motif];

  return (
    <svg
      aria-hidden
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <rect width="400" height="300" fill={c.base} />

      {/* Conseil : les marches de la démarche en cinq étapes. */}
      {motif === "marches" &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={i * 68 + 6}
            y={300 - (i + 1) * 44}
            width={56}
            height={(i + 1) * 44}
            fill={i > 3 ? c.clair : c.trait}
            opacity={0.14 + i * 0.11}
          />
        ))}

      {/* Audit : lames obliques, une seule éclairée - le point qu'on relève. */}
      {motif === "lames" && (
        <g transform="skewX(-17)">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect
              key={i}
              x={i * 54 - 30}
              y={-40}
              width={31}
              height={380}
              fill={i === 5 ? c.clair : c.trait}
              opacity={i === 5 ? 0.9 : 0.1 + (i % 3) * 0.13}
            />
          ))}
        </g>
      )}

      {/* Formation : ondes concentriques - ce qui se propage depuis un foyer. */}
      {motif === "arcs" &&
        [1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle
            key={i}
            cx="34"
            cy="300"
            r={i * 54}
            fill="none"
            stroke={i % 3 === 0 ? c.clair : c.trait}
            strokeWidth={13}
            opacity={0.5 - i * 0.05}
          />
        ))}

      {/* Veille : strates décalées - les versions successives d'une norme. */}
      {motif === "strates" &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={i % 2 === 0 ? -20 : 120}
            y={i * 52 + 4}
            width={300}
            height={34}
            fill={i === 2 ? c.clair : c.trait}
            opacity={i === 2 ? 0.85 : 0.12 + (i % 3) * 0.1}
          />
        ))}
    </svg>
  );
}

export interface CarteServiceProps {
  href: string;
  surtitre: string;
  titre: string;
  resume: string;
  motif: Motif;
  image?: string;
  action?: string;
}

export default function CarteService({
  href,
  surtitre,
  titre,
  resume,
  motif,
  image,
  action = "Découvrir",
}: CarteServiceProps) {
  return (
    <article className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-card p-8 md:p-10">
      {image ? (
        <Image
          src={image}
          alt=""
          aria-hidden
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
          <MotifService motif={motif} />
        </div>
      )}

      {/* Voile en deux passes. Le seul dégradé vertical suffisait sur un motif
          dessiné, dont on maîtrise la luminance ; il lâche sur une photographie
          où une fenêtre ou un mur clair remonte sous le surtitre. La seconde
          passe, latérale, couvre la colonne de texte alignée à gauche. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#03150Ef2] via-[#03150E99] to-[#03150E33]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#03150E8c] via-[#03150E33] to-transparent"
      />

      <div className="relative">
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-white/85 uppercase">
          {surtitre}
        </p>

        <h2 className="text-h2 mb-4 max-w-[16ch] text-white">
          <Link href={href} className="after:absolute after:inset-0">
            {titre}
          </Link>
        </h2>

        <p className="mb-7 max-w-[42ch] text-[15px] leading-relaxed text-white/90">
          {resume}
        </p>

        {/* Affordance seulement : le lien est porté par le titre. Deux liens
            imbriqués seraient du HTML invalide et un doublon au lecteur d'écran. */}
        <span className="inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-brand-encre transition group-hover:bg-brand-300">
          {action}
          <Fleche />
        </span>
      </div>
    </article>
  );
}
