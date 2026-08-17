"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  chargerAnalytique,
  consentementDonne,
  envoyerPageVue,
} from "@/lib/analytique";

/**
 * Envoi d'une vue de page à chaque navigation.
 *
 * `useSearchParams` impose un rendu client à la frontière `<Suspense>` la plus
 * proche. C'est pour ça que ce composant est isolé et enveloppé d'un Suspense
 * dans le layout : sans cette précaution, tout le site basculerait en rendu
 * dynamique et les 51 pages pré-générées seraient perdues.
 *
 * Les paramètres comptent : sur /formations, ce sont eux qui portent le filtre
 * par domaine et le tri. Savoir quels référentiels sont cherchés est
 * exactement ce que cette mesure doit apprendre.
 */
export default function Analytique() {
  const chemin = usePathname();
  const params = useSearchParams();

  useEffect(() => {
    if (!consentementDonne()) return;
    chargerAnalytique();
    const requete = params.toString();
    envoyerPageVue(chemin + (requete ? `?${requete}` : ""));
  }, [chemin, params]);

  return null;
}
