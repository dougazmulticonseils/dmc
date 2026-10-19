"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Lecteur du film de présentation, servi par le site lui-même.
 *
 * Remplace depuis le 19/10/2026 une intégration YouTube qui pointait vers le
 * film institutionnel du Dubai Multi Commodities Centre - le site présentait
 * donc la vidéo d'une autre organisation comme étant celle du cabinet.
 *
 * Héberger le fichier plutôt que de le confier à YouTube a trois effets :
 *
 * — rien n'est chargé avant le clic. `preload="none"` garantit que les 10 Mo
 *   restent sur le serveur tant que le visiteur ne demande pas la lecture ;
 * — aucun traceur tiers. L'iframe YouTube en dépose dès son chargement, donc
 *   AVANT tout consentement : le site demandait l'accord du visiteur pour la
 *   mesure d'audience et le contredisait deux blocs plus bas ;
 * — aucun lecteur externe à charger, soit près d'un mégaoctet de scripts en
 *   moins sur chaque visite de l'accueil.
 *
 * ⚠️ Le film est au format VERTICAL (720 × 1280). Un cadre 16:9 le bordait de
 * bandes noires sur plus de la moitié de la largeur. Le cadre reprend donc son
 * rapport, plafonné en largeur : un film vertical étiré sur une colonne de
 * bureau devient une tour, et écrase tout ce qui l'entoure.
 */

const FILM = "/films/expertise-iso-passeport-international.mp4";
const AFFICHE = "/films/affiche.jpg";

export default function BlocVideo({ titre }: { titre: string }) {
  const [lance, setLance] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[320px] lg:max-w-[360px]">
      <div className="rounded-bloc bg-ink-900 relative aspect-[9/16] overflow-hidden">
        {lance ? (
          /* `autoPlay` ne se heurte à aucun blocage : le clic qui a monté cet
             élément est précisément le geste que les navigateurs exigent. */
          <video
            className="absolute inset-0 h-full w-full"
            src={FILM}
            poster={AFFICHE}
            controls
            autoPlay
            playsInline
            title={titre}
          />
        ) : (
          <button
            type="button"
            onClick={() => setLance(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`Lire la vidéo : ${titre}`}
          >
            <Image
              src={AFFICHE}
              alt=""
              aria-hidden
              fill
              sizes="360px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#03150Ee6] via-[#03150E33] to-[#03150E1a]"
            />

            <span
              aria-hidden
              className="bg-brand-500 text-brand-encre absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_10px_40px_rgba(3,21,14,0.45)] transition group-hover:scale-105"
            >
              {/* Triangle décalé de 2 px : optiquement centré, un triangle
                  géométriquement centré paraît penché vers la gauche. */}
              <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                <path d="M9 5.5l10 6.5-10 6.5z" />
              </svg>
            </span>

            <span className="absolute right-5 bottom-5 left-5 text-left text-[15px] leading-snug font-semibold text-white">
              {titre}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
