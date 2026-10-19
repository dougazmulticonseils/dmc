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
 * Cinquante-sept logos d'un coup ne se regardent pas - ils se survolent, et
 * chacun perd ce qu'il apporte. Neuf mis en avant couvrant neuf secteurs
 * disent l'étendue du portefeuille mieux que la liste entière ; celle-ci reste
 * accessible d'un clic pour qui cherche son propre secteur.
 *
 * Le repli est rendu dans le HTML plutôt que monté au clic : un visiteur qui
 * cherche un nom précis le trouve avec la recherche du navigateur, même sans
 * avoir déplié. Seul l'affichage change.
 */

function Vignette({ r, grand = false }: { r: Reference; grand?: boolean }) {
  return (
    <li
      className={`border-line bg-surface flex flex-col items-center justify-center gap-2 rounded-card border p-4 ${
        grand ? "min-h-[7.5rem]" : "min-h-[5.5rem]"
      }`}
    >
      <Image
        src={r.logo}
        alt={r.nom}
        width={420}
        height={180}
        /* `mix-blend-multiply` sur carte blanche : les fichiers fournis ont
           tous un fond blanc opaque, qui disparaît ainsi sans détourage. */
        className={`w-auto max-w-full object-contain mix-blend-multiply ${
          grand ? "max-h-14" : "max-h-10"
        }`}
      />
      {grand && r.secteur && (
        <span className="text-ink-300 text-center text-xs">{r.secteur}</span>
      )}
    </li>
  );
}

export default function MurReferences() {
  const [deplie, setDeplie] = useState(false);

  return (
    <div className="flex flex-col gap-12">
      <section>
        <h3 className="text-h3 mb-1.5">Partenaires</h3>
        <p className="text-ink-300 mb-5 text-[15px]">
          Organismes avec lesquels le cabinet travaille, en Tunisie comme à
          l&apos;international.
        </p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PARTENAIRES.map((r) => (
            <Vignette key={r.logo} r={r} grand />
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-h3 mb-1.5">Ils nous font confiance</h3>
        <p className="text-ink-300 mb-5 text-[15px]">
          Du transport aérien à l&apos;agroalimentaire, de la banque au secteur
          public — {CLIENTS_VEDETTES.length + CLIENTS_AUTRES.length} organisations
          accompagnées.
        </p>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CLIENTS_VEDETTES.map((r) => (
            <Vignette key={r.logo} r={r} grand />
          ))}
        </ul>

        <ul
          /* `hidden` plutôt qu'un démontage : le contenu reste dans la page,
             donc trouvable par la recherche du navigateur. */
          hidden={!deplie}
          className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {CLIENTS_AUTRES.map((r) => (
            <Vignette key={r.logo} r={r} />
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setDeplie((v) => !v)}
          aria-expanded={deplie}
          className="border-line text-ink-900 hover:border-brand-700 hover:text-brand-700 mt-6 rounded-btn border px-5 py-2.5 text-sm font-semibold transition"
        >
          {deplie
            ? "Replier"
            : `Afficher les ${CLIENTS_AUTRES.length} autres références`}
        </button>
      </section>
    </div>
  );
}
