"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CLIENTS_AUTRES,
  CLIENTS_VEDETTES,
  PARTENAIRES,
  type Reference,
} from "@/data/references";

/**
 * Mur de références : partenaires, clients mis en avant, puis le reste du
 * portefeuille derrière un bouton.
 *
 * Soixante logos d'un coup ne se regardent pas - ils se survolent, et chacun
 * perd ce qu'il apporte. Neuf mis en avant couvrant neuf secteurs disent
 * l'étendue du portefeuille mieux que la liste entière ; celle-ci reste
 * accessible d'un clic pour qui cherche son propre secteur.
 *
 * ── Trois règles de mise en page ──────────────────────────────────────────
 *
 * **Trois colonnes, pas quatre.** Neuf vedettes sur quatre colonnes donnaient
 * 4-4-1 : la dernière ligne, seule, cassait le bloc. Trois colonnes donnent
 * 3-3-3, et la grille se referme.
 *
 * **Une seule taille de carte.** Les logos dépliés ont exactement le format
 * des neuf premiers. Les réduire aurait signalé une hiérarchie qui n'existe
 * pas : ce sont les mêmes clients, seule leur mise en avant diffère.
 *
 * **Le repli est masqué, pas démonté.** Le contenu reste dans la page, donc
 * trouvable par la recherche du navigateur même sans avoir déplié.
 */

function Vignette({ r }: { r: Reference }) {
  return (
    <li className="border-line bg-surface flex min-h-[8rem] flex-col items-center justify-center gap-2.5 rounded-card border p-5">
      <Image
        src={r.logo}
        alt={r.nom}
        width={420}
        height={180}
        /* `mix-blend-multiply` sur carte blanche : les fichiers fournis ont
           tous un fond blanc opaque, qui disparaît ainsi sans détourage. */
        className="max-h-14 w-auto max-w-full object-contain mix-blend-multiply"
      />
      {r.secteur && (
        <span className="text-ink-300 text-center text-xs">{r.secteur}</span>
      )}
    </li>
  );
}

/* Deux colonnes sur téléphone, trois dès la tablette : une seule colonne
   étirerait la section sur soixante écrans de haut. */
const GRILLE = "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4";

export default function MurReferences() {
  const [deplie, setDeplie] = useState(false);
  const total = CLIENTS_VEDETTES.length + CLIENTS_AUTRES.length;

  return (
    <div className="flex flex-col gap-12">
      <section>
        <h3 className="text-h3 mb-1.5">Partenaires</h3>
        <p className="text-ink-300 mb-5 text-[15px]">
          Organismes avec lesquels le cabinet travaille, en Tunisie comme à
          l&apos;international.
        </p>
        <ul className={GRILLE}>
          {PARTENAIRES.map((r) => (
            <Vignette key={r.logo} r={r} />
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-h3 mb-1.5">Ils nous font confiance</h3>
        <p className="text-ink-300 mb-5 text-[15px]">
          Du transport aérien à l&apos;agroalimentaire, de la banque au secteur
          public — {total} organisations accompagnées.
        </p>

        <ul className={GRILLE}>
          {CLIENTS_VEDETTES.map((r) => (
            <Vignette key={r.logo} r={r} />
          ))}
        </ul>

        <ul hidden={!deplie} className={`${GRILLE} mt-3 md:mt-4`}>
          {CLIENTS_AUTRES.map((r) => (
            <Vignette key={r.logo} r={r} />
          ))}
        </ul>

        {/* Centré et plein : c'est la seule action de la section, et le repli
            qu'il ouvre contient cinquante-trois références. Un bouton discret
            laisserait croire que le mur s'arrête aux neuf premiers. */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setDeplie((v) => !v)}
            aria-expanded={deplie}
            className="bg-brand-700 hover:bg-brand-800 rounded-btn px-7 py-3.5 text-[15px] font-semibold text-white transition"
          >
            {deplie
              ? "Replier la liste"
              : `Afficher les ${CLIENTS_AUTRES.length} autres références`}
          </button>
        </div>
      </section>
    </div>
  );
}
