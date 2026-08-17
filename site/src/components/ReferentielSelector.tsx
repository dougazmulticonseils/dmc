"use client";

import { useState } from "react";

export interface Referentiel {
  code: string;
  specificite: string;
}

/**
 * Sélecteur de référentiel pour les formations déclinables (ex. auditeur interne).
 * Remplace 8 pages quasi identiques par une seule - décision d'architecture
 * documentée dans docs/11-catalogue-formations.md (fiche B3).
 *
 * Si le trafic justifie plus tard des pages dédiées par norme, le contenu est
 * déjà structuré pour être éclaté sans réécriture.
 */
export default function ReferentielSelector({
  referentiels,
}: {
  referentiels: Referentiel[];
}) {
  const [actif, setActif] = useState(0);
  const courant = referentiels[actif];

  return (
    <section className="mb-10">
      <h2 className="text-h2 mb-3">Choisissez votre référentiel</h2>
      <p className="prose-col mb-6">
        La méthode d&apos;audit est commune ; les exigences à vérifier et les écarts
        typiques changent d&apos;une norme à l&apos;autre. Sélectionnez le référentiel
        sur lequel vous souhaitez être formé.
      </p>

      <div role="tablist" aria-label="Référentiels disponibles" className="mb-6 flex flex-wrap gap-2">
        {referentiels.map((r, i) => (
          <button
            key={r.code}
            role="tab"
            id={`ref-tab-${i}`}
            aria-selected={i === actif}
            aria-controls="ref-panel"
            type="button"
            onClick={() => setActif(i)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              i === actif
                ? "border-brand-700 bg-brand-50 font-semibold text-ink-900"
                : "border-line text-ink-500 hover:border-ink-300 hover:text-ink-900"
            }`}
          >
            {r.code}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="ref-panel"
        aria-labelledby={`ref-tab-${actif}`}
        className="rounded-card border border-line bg-surface-2 p-6"
      >
        <h3 className="text-h3 mb-2">
          Spécificités de l&apos;audit {courant.code}
        </h3>
        <p className="prose-col text-[15px]">{courant.specificite}</p>
      </div>
    </section>
  );
}
