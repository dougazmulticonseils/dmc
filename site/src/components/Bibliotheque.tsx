"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Bibliotheque.module.css";

/**
 * Étagère 3D des normes.
 *
 * Objectif : donner une entrée désirable au catalogue de normes, là où une
 * liste de titres se survole sans s'arrêter. On manipule un objet au lieu de
 * parcourir une liste.
 *
 * Deux garde-fous :
 * - le contenu reste du vrai texte dans de vrais liens : indexable, lisible
 *   au lecteur d'écran, utilisable au clavier ;
 * - la liste détaillée sous l'étagère reste la source complète. L'étagère est
 *   un supplément, jamais le seul chemin vers une norme.
 *
 * Elle n'apparaît qu'à partir de `lg` : à 390 px, neuf livres en perspective
 * deviennent illisibles et la liste fait mieux le travail.
 */

export type Reliure = "auto" | "phare" | "encre" | "ivoire";

export interface LivreNorme {
  slug: string;
  code: string;
  intitule: string;
  phare?: boolean;
  reliure?: Reliure;
}

/**
 * Trois reliures de la palette DMC. Le vert du logo est réservé aux normes
 * phares : la couleur porte une information au lieu de décorer.
 * Texte encre sur le vert (6:1) - jamais de blanc, qui tomberait à 2,4:1.
 *
 * Le CMS choisit parmi ces trois couples fond + encre, jamais une couleur
 * libre : un vert clair saisi à la main rendrait le titre illisible.
 */
const RELIURES = {
  phare: { fond: "#00bf63", encre: "#04301e" },
  encre: { fond: "#0b2239", encre: "#ffffff" }, // ink-900 : casse le tout-vert
  ivoire: { fond: "#f1eee4", encre: "#0b2239" },
} as const;

/**
 * Variations déterministes : mêmes livres au serveur et au client, donc pas de
 * décalage d'hydratation. Tables plutôt que formule - une suite calculée
 * produisait un escalier régulier, qui se voit tout de suite sur une étagère.
 */
const EPAISSEURS = [52, 68, 46, 60, 74, 50, 64, 44, 56];
const HAUTEURS = [340, 318, 352, 330, 344, 322, 356, 334, 326];
/** Recul de chaque livre dans le rayon : sur une étagère, rien n'est affleurant. */
/* Reculs portés de 12 à 28 px le 21/10/2026 : à l'ancienne amplitude le
   désalignement existait sans se voir, et la rangée gardait l'air d'un peigne. */
const PROFONDEURS = [0, -17, -6, -26, -11, -2, -22, -9, -14];

/**
 * Inclinaison de repos de chaque livre.
 *
 * Portée de ±1,2° à ±3,5° : sous deux degrés l'œil ne distingue plus un
 * défaut d'alignement d'une erreur de rendu, et les neuf livres se lisaient
 * comme neuf prismes identiques.
 *
 * Le livre actif revient à 0° (voir l'appel) : l'ouverture compose une
 * rotation sur l'axe Y, et la garder penché la ferait pivoter de travers.
 */
function inclinaison(i: number) {
  return (((i * 31) % 5) - 2) * 1.75; // -3,5 à +3,5 deg
}

/** Délai de grâce : un survol qui balaie l'étagère ne doit pas tout ouvrir. */
const DELAI_SURVOL = 90;
const DELAI_SORTIE = 120;

export default function Bibliotheque({ normes }: { normes: LivreNorme[] }) {
  const [actif, setActif] = useState<number | null>(null);
  const plateau = useRef<HTMLDivElement>(null);
  const liens = useRef<(HTMLAnchorElement | null)[]>([]);

  // La caméra est pilotée hors de React : à 60 images par seconde, un état
  // par mouvement de souris ferait re-rendre les neuf livres pour rien.
  const camera = useRef({ y: -11, depart: 0, origine: 0, glisse: false, bouge: false });

  const appliquerCamera = useCallback(() => {
    if (plateau.current) {
      // Le plongé doit reprendre celui du module, sinon l'étagère se redresse
      // d'un coup au premier glissement.
      plateau.current.style.transform = `rotateX(7deg) rotateY(${camera.current.y}deg)`;
    }
  }, []);

  const surPointerDown = (e: React.PointerEvent) => {
    camera.current.glisse = true;
    camera.current.bouge = false;
    camera.current.depart = e.clientX;
    camera.current.origine = camera.current.y;
  };

  const surPointerMove = (e: React.PointerEvent) => {
    if (!camera.current.glisse) return;
    const delta = e.clientX - camera.current.depart;

    // La capture n'est prise qu'une fois le glissement avéré. La poser dès le
    // `pointerdown` redirigerait le clic vers la scène : le lien du livre ne
    // recevait plus rien et l'étagère ne répondait plus au clic.
    if (Math.abs(delta) > 4 && !camera.current.bouge) {
      camera.current.bouge = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!camera.current.bouge) return;

    camera.current.y = Math.max(-30, Math.min(30, camera.current.origine + delta * 0.12));
    appliquerCamera();
  };

  const surPointerUp = (e: React.PointerEvent) => {
    camera.current.glisse = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Le survol ouvre le livre ; le clavier le verrouille ouvert. Sans ce verrou,
  // sortir la souris de la scène refermerait un livre choisi aux flèches.
  const minuterie = useRef<number | null>(null);
  const verrouille = useRef(false);

  useEffect(() => () => {
    if (minuterie.current) window.clearTimeout(minuterie.current);
  }, []);

  const surEntree = (i: number) => {
    if (minuterie.current) window.clearTimeout(minuterie.current);
    minuterie.current = window.setTimeout(() => {
      verrouille.current = false;
      setActif(i);
    }, DELAI_SURVOL);
  };

  const surSortie = () => {
    if (minuterie.current) window.clearTimeout(minuterie.current);
    if (verrouille.current) return;
    minuterie.current = window.setTimeout(() => setActif(null), DELAI_SORTIE);
  };

  const choisir = (i: number | null) => {
    if (minuterie.current) window.clearTimeout(minuterie.current);
    verrouille.current = i !== null;
    setActif(i);
    if (i !== null) liens.current[i]?.focus();
  };

  const surClavier = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      choisir(null);
      return;
    }
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const pas = e.key === "ArrowRight" ? 1 : -1;
    const depart = actif ?? (pas > 0 ? -1 : normes.length);
    const cible = Math.max(0, Math.min(normes.length - 1, depart + pas));
    choisir(cible);
  };

  return (
    <div className="hidden lg:block" onKeyDown={surClavier}>
      <div
        className={styles.scene}
        onPointerDown={surPointerDown}
        onPointerMove={surPointerMove}
        onPointerUp={surPointerUp}
        onPointerLeave={surPointerUp}
      >
        <div className={styles.plateau} ref={plateau}>
          <div className={styles.support}>
            <ul className={styles.rangee}>
              {normes.map((n, i) => {
                // Le choix du CMS prime ; « auto » retombe sur la règle
                // d'origine - vert pour les expertises rares, alternance sinon.
                const cle =
                  n.reliure && n.reliure !== "auto"
                    ? n.reliure
                    : n.phare
                      ? "phare"
                      : i % 2 === 0
                        ? "encre"
                        : "ivoire";
                const reliure = RELIURES[cle];

                const dx =
                  actif === null || actif === i
                    ? "0px"
                    : i < actif
                      ? "calc(var(--ecart) * -1)"
                      : "var(--ecart)";

                return (
                  <li
                    key={n.slug}
                    className={styles.livre}
                    data-actif={actif === i}
                    data-recule={actif !== null && actif !== i}
                    onPointerEnter={() => surEntree(i)}
                    onPointerLeave={surSortie}
                    style={
                      {
                        "--e": `${EPAISSEURS[i % EPAISSEURS.length]}px`,
                        "--h": `${HAUTEURS[i % HAUTEURS.length]}px`,
                        "--dz": `${PROFONDEURS[i % PROFONDEURS.length]}px`,
                        "--dx": dx,
                        "--incline": `${actif === i ? 0 : inclinaison(i)}deg`,
                        "--fond": reliure.fond,
                        "--encre": reliure.encre,
                      } as React.CSSProperties
                    }
                  >
                    <Link
                      href={`/normes/${n.slug}`}
                      className={styles.sortie}
                      draggable={false}
                      // Tabuler jusqu'à un livre l'ouvre, comme le survol à la
                      // souris. Sans cela les flèches repartaient du premier
                      // livre au lieu de celui qui a le focus.
                      onFocus={() => choisir(i)}
                      ref={(el) => {
                        liens.current[i] = el;
                      }}
                      // Le clic ouvre la fiche directement : la couverture est
                      // déjà montrée par le survol. Seul le glissement de
                      // l'étagère annule la navigation, sinon toute rotation
                      // finirait par un départ de page non voulu.
                      onClick={(e) => {
                        if (camera.current.bouge) e.preventDefault();
                      }}
                    >
                      <span className={styles.bloc}>
                        <span className={`${styles.face} ${styles.dos}`}>
                          <span className={styles.texteDos}>
                            <span className={styles.codeDos}>{n.code}</span>{" "}
                            <span className={styles.intituleDos}>{n.intitule}</span>
                          </span>
                          <span className={styles.chevron} aria-hidden>
                            &raquo;
                          </span>
                        </span>

                        {/* La couverture répète mot pour mot le dos. Sans ce
                            masquage, le lecteur d'écran annonçait « ISO 9001
                            Management de la qualité Certification ISO 9001
                            Management de la qualité DMC » - trois fois la même
                            information, neuf fois de suite sur l'étagère. */}
                        <span
                          className={`${styles.face} ${styles.couverture}`}
                          aria-hidden
                        >
                          <span className={styles.surtitreCouv}>
                            {n.phare ? "Expertise rare" : "Certification"}
                          </span>
                          <span>
                            <span className={styles.codeCouv}>{n.code}</span>
                            <span className={styles.intituleCouv}>{n.intitule}</span>
                          </span>
                          <span className={styles.piedCouv}>
                            <span>DMC</span>
                            <span aria-hidden>&raquo;</span>
                          </span>
                        </span>

                        <span
                          className={`${styles.face} ${styles.dosArriere}`}
                          aria-hidden
                        />
                        <span className={`${styles.face} ${styles.tranche}`} aria-hidden />
                        <span className={`${styles.face} ${styles.haut}`} aria-hidden />
                      </span>
                    </Link>

                    <span className={styles.ombre} aria-hidden />
                  </li>
                );
              })}
            </ul>

            {/* Le meuble, dessiné après la rangée : il se place derrière par
                sa position en Z, pas par son ordre dans le DOM. */}
            <div className={styles.fond} aria-hidden />
            <div className={`${styles.montant} ${styles.montantGauche}`} aria-hidden />
            <div className={`${styles.montant} ${styles.montantDroit}`} aria-hidden />
            <div className={styles.planche} aria-hidden />
            <div className={styles.chant} aria-hidden />
          </div>
        </div>
      </div>

      {/* La ligne « Survol · Clic · Glisser · Flèches » a été retirée : une
          interface qui doit expliquer son mode d'emploi avoue qu'elle n'est pas
          évidente. Ici, approcher la souris suffit à sortir un livre. */}
    </div>
  );
}
