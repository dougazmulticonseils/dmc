"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Compteur qui monte de 0 jusqu'à la valeur cible au moment où il entre à l'écran.
 *
 * Précaution importante : la valeur finale est rendue côté serveur et reste le
 * contenu du DOM tant que le composant n'a pas démarré. Sans JavaScript, ou si
 * l'animation échoue, le visiteur voit « 100+ » - jamais « 0 ». Deux concurrents
 * affichent un « 00 » figé faute d'avoir pris cette précaution (doc 08 §1.5).
 *
 * L'animation est également désactivée si le système demande de réduire les
 * animations.
 */
export default function CompteurAnime({
  valeur,
  className = "",
  duree = 1400,
}: {
  /** Valeur telle qu'affichée, ex. « 100+ », « 2009 », « +17 ». */
  valeur: string;
  className?: string;
  duree?: number;
}) {
  // Sépare un éventuel préfixe/suffixe du nombre : « 100+ » → « 100 » et « + »
  const match = valeur.match(/^(\D*)(\d[\d\s]*)(\D*)$/);
  const cible = match ? Number(match[2].replace(/\s/g, "")) : NaN;
  const prefixe = match?.[1] ?? "";
  const suffixe = match?.[3] ?? "";

  const [affiche, setAffiche] = useState<string>(valeur);
  const ref = useRef<HTMLSpanElement>(null);
  const demarre = useRef(false);

  useEffect(() => {
    if (!Number.isFinite(cible) || cible <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || demarre.current) return;
        demarre.current = true;
        observer.disconnect();

        const debut = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - debut) / duree, 1);
          // Décélération : rapide au début, lente à l'arrivée
          const eased = 1 - Math.pow(1 - p, 3);
          setAffiche(prefixe + Math.round(cible * eased) + (p === 1 ? suffixe : ""));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [cible, prefixe, suffixe, duree]);

  return (
    <span ref={ref} className={className}>
      {affiche}
    </span>
  );
}
