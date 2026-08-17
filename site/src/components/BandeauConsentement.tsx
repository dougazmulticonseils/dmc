"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CLE_CONSENTEMENT as CLE,
  chargerAnalytique,
  envoyerPageVue,
} from "@/lib/analytique";

/**
 * Bandeau de consentement (backlog E18-02 / E19-04).
 *
 * L'analytique ne se charge qu'après acceptation explicite - jamais avant.
 * Le choix est mémorisé localement. Refuser est aussi facile qu'accepter :
 * deux boutons de même poids, aucun pré-cochage.
 *
 * Ce bandeau n'existe que parce que Google Analytics dépose des cookies. Un
 * outil sans cookie (Plausible, Umami) le rendrait inutile - et ferait compter
 * 100 % des visiteurs au lieu des seuls consentants (doc 04 §8).
 */

export default function BandeauConsentement() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const choix = localStorage.getItem(CLE);
      if (choix === "accepte") chargerAnalytique();
      if (!choix) setVisible(true);
    } catch {
      // Stockage indisponible : on n'affiche rien et on ne mesure rien.
    }
  }, []);

  const repondre = (choix: "accepte" | "refuse") => {
    try {
      localStorage.setItem(CLE, choix);
    } catch {}
    if (choix === "accepte") {
      chargerAnalytique();
      // La vue de la page en cours serait perdue : le composant de suivi s'est
      // exécuté avant l'acceptation, et aucune navigation ne suivra forcément.
      envoyerPageVue(window.location.pathname + window.location.search);
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Consentement à la mesure d'audience"
      className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:right-5 md:bottom-5 md:max-w-md"
    >
      <div className="rounded-bloc bg-white p-6 shadow-[0_10px_40px_rgba(11,34,57,0.18)] ring-1 ring-line">
        <h2 className="mb-2 text-lg font-semibold text-ink-900">
          Mesure d&apos;audience
        </h2>
        <p className="mb-5 text-[15px] text-ink-500">
          Nous aimerions mesurer la fréquentation du site pour l&apos;améliorer.
          Aucune donnée n&apos;est collectée sans votre accord.{" "}
          <Link href="/confidentialite" className="text-brand-700 underline">
            En savoir plus
          </Link>
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => repondre("accepte")}
            className="rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Accepter
          </button>
          <button
            type="button"
            onClick={() => repondre("refuse")}
            className="rounded-full border border-ink-900/20 px-5 py-2.5 text-sm font-medium text-ink-900 transition hover:border-ink-900/45"
          >
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}
