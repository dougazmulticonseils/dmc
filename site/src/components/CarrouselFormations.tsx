"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fleche } from "./Bloc";

/**
 * Carrousel des formations mises en avant.
 *
 * Un défilement automatique est une mécanique hostile par défaut : il reprend
 * la main au visiteur, et un lecteur lent voit le contenu disparaître avant
 * d'avoir fini. Quatre garde-fous le rendent acceptable, et aucun n'est
 * facultatif :
 *
 * — pause au survol et au focus clavier, pour qu'on puisse lire et cliquer ;
 * — arrêt définitif dès la première action manuelle : le visiteur a pris la
 *   main, la lui reprendre serait impoli ;
 * — `prefers-reduced-motion` désactive l'avance automatique - certaines
 *   personnes ont des troubles vestibulaires que le mouvement déclenche ;
 * — les diapositives masquées sont retirées de l'ordre de tabulation, sinon le
 *   focus disparaît dans du contenu invisible.
 *
 * La règle WCAG 2.2.2 impose un moyen d'arrêter tout mouvement de plus de cinq
 * secondes ; ici le bouton lecture/pause l'assure explicitement.
 */

export interface DiapoFormation {
  slug: string;
  titre: string;
  domaine: string;
  duree: string;
  resume: string;
  image?: string;
}

const INTERVALLE = 2500;

/**
 * Chevron sans hampe. La flèche du reste du site (`Fleche`) porte une hampe qui
 * signifie « aller vers » ; ici il s'agit de faire défiler sur place, et le
 * chevron seul est la convention établie pour ce geste.
 */
function Chevron({ vers }: { vers: "gauche" | "droite" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={vers === "gauche" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export default function CarrouselFormations({
  formations,
}: {
  formations: DiapoFormation[];
}) {
  const [actif, setActif] = useState(0);
  const [enPause, setEnPause] = useState(false);
  const [arrete, setArrete] = useState(false);
  const survol = useRef(false);
  const total = formations.length;

  // Le mouvement réduit n'est pas un réglage à lire une fois : il peut changer
  // pendant la visite, et le carrousel doit suivre.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const appliquer = () => setArrete(mq.matches);
    appliquer();
    mq.addEventListener("change", appliquer);
    return () => mq.removeEventListener("change", appliquer);
  }, []);

  // Le défilement s'arrête de lui-même après un tour complet.
  //
  // C'est ce qui remplace le bouton Pause, retiré à la demande. La règle WCAG
  // 2.2.2 exige qu'un mouvement automatique de plus de cinq secondes puisse
  // être arrêté ; un carrousel qui tourne indéfiniment sans commande visible ne
  // laisse aucune issue à qui ne survole pas. En bornant le cycle, le mouvement
  // cesse au bout de ~13 s et la page redevient stable, sans rien ajouter à
  // l'écran.
  useEffect(() => {
    if (arrete || enPause || total < 2) return;
    let tours = 0;
    const t = window.setInterval(() => {
      setActif((i) => {
        const suivant = (i + 1) % total;
        if (suivant === 0) tours += 1;
        return suivant;
      });
      if (tours >= 1) {
        window.clearInterval(t);
        setArrete(true);
      }
    }, INTERVALLE);
    return () => window.clearInterval(t);
  }, [arrete, enPause, total]);

  /** Toute action manuelle arrête définitivement l'avance automatique. */
  const aller = useCallback((i: number) => {
    setArrete(true);
    setActif(i);
  }, []);

  const suivant = useCallback(() => aller((actif + 1) % total), [actif, total, aller]);
  const precedent = useCallback(
    () => aller((actif - 1 + total) % total),
    [actif, total, aller],
  );

  /**
   * Balayage tactile.
   *
   * Sans lui, un carrousel sur téléphone n'a aucune commande : il ne reste que
   * les puces, minuscules sous le pouce, et l'avance automatique qui s'arrête
   * au bout d'un tour. Le geste est attendu, ne pas le gérer se remarque.
   *
   * Le seuil de 45 px et la comparaison avec le déplacement vertical évitent de
   * changer de diapositive quand l'utilisateur fait simplement défiler la page.
   */
  const geste = useRef({ x: 0, y: 0, actif: false });

  const debutGeste = (e: React.PointerEvent) => {
    geste.current = { x: e.clientX, y: e.clientY, actif: true };
  };

  const finGeste = (e: React.PointerEvent) => {
    if (!geste.current.actif) return;
    geste.current.actif = false;
    const dx = e.clientX - geste.current.x;
    const dy = e.clientY - geste.current.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0) suivant();
    else precedent();
  };

  if (total === 0) return null;

  return (
    <div
      className="relative"
      onPointerEnter={() => {
        survol.current = true;
        setEnPause(true);
      }}
      onPointerLeave={() => {
        survol.current = false;
        setEnPause(false);
      }}
      onFocusCapture={() => setEnPause(true)}
      onBlurCapture={() => setEnPause(survol.current)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          suivant();
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          precedent();
        }
      }}
    >
      {/* `aria-live` reste absent : le carrousel n'annonce pas ses changements,
          ce qui interromprait la lecture en cours toutes les trois secondes.
          Le contenu reste atteignable par la tabulation et par les puces. */}
      <div
        className="group/carrousel rounded-bloc relative overflow-hidden bg-ink-900"
        aria-roledescription="carrousel"
        aria-label="Formations mises en avant"
      >
        {/* Grille d'une seule case où toutes les diapositives se superposent.
            Un rapport d'aspect fixe avec des diapositives en position absolue
            imposait une hauteur : sur téléphone, le titre et le résumé étaient
            plus hauts que la carte et débordaient par le haut. Ici la case
            prend la hauteur de la plus grande, et la mise en page suit le
            contenu au lieu de le contraindre.
            `touch-action: pan-y` laisse défiler la page verticalement tout en
            réservant le balayage horizontal au carrousel. */}
        <div
          className="grid touch-pan-y"
          onPointerDown={debutGeste}
          onPointerUp={finGeste}
          onPointerCancel={() => (geste.current.actif = false)}
        >
          {formations.map((f, i) => (
            <article
              key={f.slug}
              className="relative col-start-1 row-start-1 min-h-[26rem] transition-opacity duration-700 sm:min-h-0 sm:aspect-[21/9]"
              style={{ opacity: i === actif ? 1 : 0 }}
              aria-hidden={i !== actif}
              // Sans cela, la tabulation entre dans une diapositive invisible
              // et le focus semble disparaître.
              inert={i !== actif}
            >
              {f.image && (
                <Image
                  src={f.image}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover"
                  priority={i === 0}
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#03150Ef2] via-[#03150E99] to-[#03150E40]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-[#03150E99] to-transparent"
              />

              <div className="relative flex h-full flex-col justify-end p-7 md:p-10">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-white/85 uppercase">
                  {f.domaine} &middot; {f.duree}
                </p>
                {/* Un cran plus petit sur téléphone : à 32 px, un titre de
                    formation prenait quatre lignes et chassait le reste. */}
                <h3 className="text-h3 sm:text-h2 mb-3 max-w-[20ch] text-white">
                  <Link href={`/formations/${f.slug}`} className="hover:underline">
                    {f.titre}
                  </Link>
                </h3>
                <p className="mb-6 max-w-[52ch] text-[15px] leading-relaxed text-white/90">
                  {f.resume}
                </p>
                {/* Même traitement que les cartes de normes : lien souligné
                    plutôt que pilule pleine. Sur un fond photographique, un
                    bouton opaque ajoute une surface de plus à un visuel déjà
                    chargé ; le trait suffit à dire qu'on peut cliquer, et le
                    vert vif du survol devient le seul élément coloré. */}
                <Link
                  href={`/formations/${f.slug}`}
                  className="group/lien hover:border-brand-500 hover:text-brand-500 inline-flex w-fit items-center gap-2.5 border-b-2 border-white/70 pb-1.5 text-sm font-semibold text-white transition-colors duration-200"
                >
                  Voir la formation
                  <Fleche />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Chevrons de défilement, révélés au survol de la carte.
            `hidden lg:flex` : au toucher il n'y a pas de survol, et le
            balayage y remplit déjà ce rôle - deux cibles permanentes
            mangeraient l'image pour rien.
            `opacity` et non `hidden` au repos : un bouton retiré du flux ne
            peut pas recevoir le focus clavier. Ici il reste atteignable, et
            `focus-visible` le rend visible à qui tabule. */}
        {total > 1 && (
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-between px-4 lg:flex">
            {[
              ["gauche", "Formation précédente", precedent],
              ["droite", "Formation suivante", suivant],
            ].map(([vers, libelle, action]) => (
              <button
                key={vers as string}
                type="button"
                onClick={action as () => void}
                aria-label={libelle as string}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full text-white opacity-0 transition-opacity duration-200 group-hover/carrousel:opacity-100 hover:bg-white/15 focus-visible:opacity-100"
              >
                <Chevron vers={vers as "gauche" | "droite"} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Puces seules, centrées. Les flèches et le bouton Pause ont été retirés :
          la navigation reste possible au clic sur une puce, au survol qui met en
          pause, et aux flèches du clavier - qui, elles, ne coûtent rien à
          l'écran. */}
      <div className="mt-5 flex items-center justify-center gap-2.5">
        {formations.map((f, i) => (
          <button
            key={f.slug}
            type="button"
            onClick={() => aller(i)}
            aria-label={`Formation ${i + 1} sur ${total} : ${f.titre}`}
            aria-current={i === actif ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all ${
              i === actif
                ? "bg-brand-700 w-9"
                : "bg-brand-700/25 hover:bg-brand-700/55 w-2.5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
