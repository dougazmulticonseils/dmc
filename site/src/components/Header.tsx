"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

export interface EntreeIndex {
  titre: string;
  sousTitre: string;
  href: string;
  type: "Norme" | "Formation" | "Page";
}

const PAGES = [
  { href: "/a-propos", label: "Le cabinet", desc: "Le cabinet depuis 2009 et son expertise" },
  { href: "/services", label: "Services", desc: "Conseil, audit, formation, veille" },
  { href: "/normes", label: "Normes", desc: "Les référentiels que nous couvrons" },
  { href: "/formations", label: "Formations", desc: "Le catalogue complet" },
  { href: "/ressources", label: "Ressources", desc: "Guides de fond sur les normes" },
  { href: "/references", label: "Références", desc: "Clients, cas et témoignages" },
  { href: "/contact", label: "Contact", desc: "Nous joindre" },
];

function normaliser(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Header({ index = [] }: { index?: EntreeIndex[] }) {
  const pathname = usePathname();
  const surHero = pathname === "/";
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [q, setQ] = useState("");
  const champ = useRef<HTMLInputElement>(null);

  // Fermer les panneaux au changement de page et sur Échap
  useEffect(() => {
    setMenuOuvert(false);
    setRechercheOuverte(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOuvert(false);
        setRechercheOuverte(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (rechercheOuverte) champ.current?.focus();
  }, [rechercheOuverte]);

  const resultats = useMemo(() => {
    const t = normaliser(q.trim());
    if (t.length < 2) return [];
    return index
      .filter(
        (e) =>
          normaliser(e.titre).includes(t) || normaliser(e.sousTitre).includes(t),
      )
      .slice(0, 8);
  }, [q, index]);

  // Effet verre : fond translucide + flou d'arrière-plan + saturation, liseré clair
  // et reflet interne en haut. Le contenu défile visiblement dessous.
  const VERRE =
    "bg-white/62 backdrop-blur-2xl backdrop-saturate-150 ring-1 ring-white/70 " +
    "shadow-[0_8px_32px_rgba(11,34,57,0.10),inset_0_1px_0_rgba(255,255,255,0.85)]";
  const pilule = `flex items-center rounded-full transition ${VERRE}`;

  return (
    <>
      {/* Pas de bandeau : les deux groupes flottent au-dessus du contenu,
          toujours visibles, sur toutes les pages. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_input]:pointer-events-auto">
        <div className="mx-auto flex max-w-360 items-center gap-3 px-4 py-4 md:px-7 md:py-5">
          {/* Groupe gauche détaché : menu + logo seul, sans raison sociale */}
          <div className={pilule + " gap-1 p-1.5"}>
            <button
              type="button"
              onClick={() => {
                setMenuOuvert((v) => !v);
                setRechercheOuverte(false);
              }}
              aria-expanded={menuOuvert}
              aria-controls="menu-principal"
              aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid h-10 w-10 place-items-center rounded-full text-ink-900 transition hover:bg-surface-2"
            >
              {menuOuvert ? (
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                  <path
                    d="M3 3l12 12M15 3L3 15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden>
                  <path
                    d="M0 1h18M0 7h18M0 13h18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>

            <Link
              href="/"
              aria-label="Dougaz Multi Conseils - accueil"
              className="grid h-10 place-items-center rounded-full px-3 transition hover:bg-surface-2"
            >
              <Image
                src="/brand/logo-dmc.png"
                alt="Dougaz Multi Conseils"
                width={160}
                height={70}
                priority
                className="h-6 w-auto"
              />
            </Link>
          </div>

          {/* Groupe droite détaché : recherche + action principale */}
          <div className={pilule + " ml-auto gap-1 p-1.5"}>
            <button
              type="button"
              onClick={() => {
                setRechercheOuverte((v) => !v);
                setMenuOuvert(false);
              }}
              aria-expanded={rechercheOuverte}
              aria-controls="panneau-recherche"
              aria-label="Rechercher dans le site"
              className="grid h-10 w-10 place-items-center rounded-full text-ink-900 transition hover:bg-surface-2"
            >
              <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden>
                <circle
                  cx="7"
                  cy="7"
                  r="5.4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M11.2 11.2L16 16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <span aria-hidden className="my-1.5 w-px self-stretch bg-line" />

            {/* Texte vert sur blanc : brand-800 (5,8:1). Le vert du logo lui-même
                ne tient que 2,4:1 en texte sur blanc - il reste réservé aux aplats. */}
            {/* Corps réduit et `whitespace-nowrap` sous sm : à 15 px, l'intitulé
                se coupait en « Demander un » / « devis » et la pilule de
                l'en-tête passait sur deux lignes. Le libellé reste entier. */}
            <Link
              href="/devis"
              className="rounded-full px-3 py-2.5 text-[13px] font-semibold whitespace-nowrap text-brand-800 transition hover:bg-brand-50 sm:px-4 sm:text-[15px]"
            >
              Demander un devis
            </Link>
          </div>
        </div>

        {/* Panneau de navigation */}
        {menuOuvert && (
          <div
            id="menu-principal"
            className="mx-auto max-w-360 px-4 md:px-7"
          >
            <nav
              aria-label="Navigation principale"
              className={`pointer-events-auto rounded-bloc p-4 md:p-6 ${VERRE}`}
            >
              <ul className="grid gap-1 md:grid-cols-3">
                {PAGES.map((p) => (
                  <li key={p.href}>
                    {/* Survol : la carte s'éclaircit (effet d'origine, conservé)
                        et les deux lignes passent au vert en fondu.

                        Vert `brand-700` et non le vert du logo : #00BF63 ne
                        tient que 2,43:1 sur blanc, il reste réservé aux aplats
                        (voir l'en-tête de globals.css). Le titre descend d'un
                        cran en `brand-800` pour garder sa hiérarchie sur la
                        description.

                        `focus-visible` traité comme le survol : au clavier, le
                        liseré seul ne dit pas où l'on est dans une grille de
                        sept entrées. */}
                    <Link
                      href={p.href}
                      className="survol-menu group block rounded-card px-4 py-3 transition duration-200 hover:bg-surface-2 focus-visible:bg-surface-2"
                    >
                      <span className="block font-semibold text-ink-900 transition-colors duration-200 group-hover:text-brand-800 group-focus-visible:text-brand-800">
                        {p.label}
                      </span>
                      <span className="block text-sm text-ink-500 transition-colors duration-200 group-hover:text-brand-700 group-focus-visible:text-brand-700">
                        {p.desc}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line px-4 pt-4 text-sm">
                <a
                  href="tel:+21628701729"
                  className="font-medium text-ink-700 hover:underline"
                >
                  +216 28 701 729
                </a>
                {/* Doit rester identique au NAP de Footer.tsx et à
                    content/parametres.json. L'adresse Gmail qui figurait ici
                    avait survécu à deux corrections faites ailleurs :
                    trois copies, trois endroits à changer. */}
                <a
                  href="mailto:contact@d-multiconseils.com"
                  className="text-ink-500 hover:underline"
                >
                  contact@d-multiconseils.com
                </a>
              </div>
            </nav>
          </div>
        )}

        {/* Panneau de recherche */}
        {rechercheOuverte && (
          <div
            id="panneau-recherche"
            className="mx-auto max-w-360 px-4 md:px-7"
          >
            <div
              className={`pointer-events-auto rounded-bloc p-4 md:p-6 ${VERRE}`}
            >
              <label htmlFor="q" className="sr-only">
                Rechercher une norme ou une formation
              </label>
              <input
                id="q"
                ref={champ}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Rechercher une norme, une formation…"
                className="w-full rounded-full border border-line bg-surface-2 px-5 py-3.5 text-ink-900 outline-none focus:border-brand-700 focus:bg-white"
              />

              {q.trim().length >= 2 && (
                <ul className="mt-4 space-y-1" aria-live="polite">
                  {resultats.length === 0 && (
                    <li className="px-4 py-3 text-ink-500">
                      Aucun résultat pour « {q.trim()} ».
                    </li>
                  )}
                  {resultats.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={r.href}
                        className="flex items-baseline gap-3 rounded-card px-4 py-3 transition hover:bg-surface-2"
                      >
                        <span className="w-20 shrink-0 text-xs font-semibold tracking-wider text-brand-700 uppercase">
                          {r.type}
                        </span>
                        <span>
                          <span className="block font-medium text-ink-900">
                            {r.titre}
                          </span>
                          <span className="block text-sm text-ink-500">
                            {r.sousTitre}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Le header étant hors flux, les pages autres que l'accueil ont besoin
          d'une réserve en haut. Le hero, lui, passe volontairement dessous. */}
      {!surHero && <div aria-hidden className="h-24 md:h-28" />}

      {/* Voile de fermeture */}
      {(menuOuvert || rechercheOuverte) && (
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => {
            setMenuOuvert(false);
            setRechercheOuverte(false);
          }}
          className="fixed inset-0 z-30 cursor-default bg-ink-900/20"
        />
      )}
    </>
  );
}
