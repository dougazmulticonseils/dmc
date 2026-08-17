"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Lecteur vidéo à chargement différé.
 *
 * L'iframe YouTube n'est insérée qu'au clic. Trois raisons, et la dernière
 * suffirait :
 *
 * — poids : le lecteur YouTube pèse près d'un mégaoctet de scripts, chargé sur
 *   chaque visite de l'accueil même si personne ne lance la vidéo ;
 * — performance : ce poids arrive pendant le rendu initial et pèse directement
 *   sur le temps d'affichage du contenu principal ;
 * — vie privée : YouTube dépose ses traceurs dès le chargement de l'iframe,
 *   donc AVANT tout consentement. Le site demande l'accord du visiteur pour la
 *   mesure d'audience ; le contredire deux blocs plus bas n'aurait aucun sens.
 *
 * Le domaine `youtube-nocookie.com` limite en plus le dépôt de cookies une fois
 * la lecture lancée - à ce moment, le visiteur a explicitement demandé la vidéo.
 *
 * La vignette vient de YouTube, servie en `unoptimized` : c'est déjà un JPEG
 * dimensionné, le faire retraiter par l'optimiseur ajouterait une requête sans
 * rien gagner.
 */

export default function BlocVideo({
  identifiant,
  titre,
}: {
  identifiant: string;
  titre: string;
}) {
  const [lance, setLance] = useState(false);

  if (!identifiant) return null;

  return (
    <div className="rounded-bloc bg-ink-900 relative aspect-video overflow-hidden">
      {lance ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${identifiant}?autoplay=1&rel=0&modestbranding=1&hl=fr`}
          title={titre}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLance(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`Lire la vidéo : ${titre}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${identifiant}/maxresdefault.jpg`}
            alt=""
            aria-hidden
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#03150Ee6] via-[#03150E4d] to-[#03150E33]"
          />

          <span
            aria-hidden
            className="bg-brand-500 text-brand-encre absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_10px_40px_rgba(3,21,14,0.45)] transition group-hover:scale-105"
          >
            {/* Triangle décalé de 2 px : optiquement centré, un triangle
                géométriquement centré paraît penché vers la gauche. */}
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
              <path d="M9 5.5l10 6.5-10 6.5z" />
            </svg>
          </span>

          <span className="text-h3 absolute right-7 bottom-7 left-7 text-left text-white md:right-10 md:bottom-10 md:left-10">
            {titre}
          </span>
        </button>
      )}
    </div>
  );
}
