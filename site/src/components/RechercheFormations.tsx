"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Champ de recherche du catalogue.
 *
 * Le filtrage se fait côté serveur via l'URL : le résultat est partageable,
 * indexable et fonctionne au retour arrière. La saisie est temporisée pour ne
 * pas déclencher une navigation à chaque frappe.
 */
export default function RechercheFormations({
  valeur,
  domaine,
  tri,
}: {
  valeur: string;
  domaine?: string;
  tri?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState(valeur);

  useEffect(() => setQ(valeur), [valeur]);

  useEffect(() => {
    if (q === valeur) return;
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (domaine) p.set("domaine", domaine);
      if (tri && tri !== "pertinence") p.set("tri", tri);
      if (q.trim()) p.set("q", q.trim());
      const s = p.toString();
      router.replace(s ? `/formations?${s}` : "/formations", { scroll: false });
    }, 350);
    return () => clearTimeout(t);
  }, [q, valeur, domaine, tri, router]);

  return (
    <div className="mb-8">
      <label htmlFor="recherche-formations" className="sr-only">
        Rechercher une formation
      </label>
      <div className="relative max-w-xl">
        <span
          aria-hidden
          className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-300"
        >
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
            <circle cx="7" cy="7" r="5.4" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M11.2 11.2L16 16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <input
          id="recherche-formations"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher une norme, un domaine, un module…"
          className="w-full rounded-full border border-line bg-surface-2 py-3.5 pr-5 pl-12 text-ink-900 outline-none transition focus:border-brand-700 focus:bg-white"
        />
      </div>
    </div>
  );
}
