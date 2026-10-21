import Link from "next/link";
import Image from "next/image";
import CompteurAnime from "@/components/CompteurAnime";

/** Bascule entre le décor photographique et les crêtes dessinées en SVG.
 *  Une seule ligne à changer pour comparer les deux. */
const VISUEL: "photo" | "svg" = "svg";

/**
 * Hero pleine largeur - dégradé et crêtes en couches successives.
 *
 * Le dégradé ne reste pas vert : il glisse vers le teal puis vers l'ink navy du bas.
 * Deux raisons - cela évite le « mur de vert » (le doc 08 plafonne l'accent à 10 % de
 * la surface), et le bas du hero se fond dans la bande sombre qui suit, sans couture.
 *
 * L'effet de fondu vient de deux choses :
 *   1. chaque crête est remplie d'un dégradé qui s'éclaircit vers son sommet,
 *      ce qui simule la brume atmosphérique et donne la profondeur ;
 *   2. un voile sombre en haut garantit le contraste du header et du titre.
 *
 * Tout est en SVG inline : aucune image à charger, net à toutes les résolutions.
 */

/** Cinq plans, du plus lointain au plus proche. Les plans avancent du blanc vers
 *  le vert : c'est cet écart de valeur qui crée la profondeur. */
const CRETES = [
  {
    d: "M0,430 L80,360 L150,400 L240,300 L320,370 L410,270 L500,350 L580,310 L670,380 L760,290 L850,355 L940,265 L1030,340 L1120,300 L1210,370 L1300,285 L1380,345 L1440,320 L1440,720 L0,720 Z",
    haut: "#F2FBF6",
    bas: "#DCF3E7",
    opacite: 0.85,
  },
  {
    d: "M0,490 L100,420 L190,465 L290,375 L380,440 L470,395 L570,455 L660,385 L750,445 L840,405 L930,460 L1020,390 L1110,450 L1200,410 L1290,465 L1380,400 L1440,440 L1440,720 L0,720 Z",
    haut: "#E3F7ED",
    bas: "#C2EBD8",
    opacite: 0.9,
  },
  {
    d: "M0,555 L120,490 L230,540 L340,455 L450,520 L560,470 L670,545 L780,485 L890,540 L1000,475 L1110,535 L1220,490 L1330,545 L1440,500 L1440,720 L0,720 Z",
    haut: "#C6ECDB",
    bas: "#93DCB9",
    opacite: 0.92,
  },
  {
    d: "M0,620 L140,565 L280,610 L420,555 L560,615 L700,570 L840,620 L980,560 L1120,612 L1260,568 L1400,618 L1440,590 L1440,720 L0,720 Z",
    haut: "#8FDBB6",
    bas: "#48C68F",
    opacite: 0.95,
  },
  {
    d: "M0,678 L160,645 L320,680 L480,650 L640,684 L800,655 L960,686 L1120,652 L1280,688 L1440,660 L1440,720 L0,720 Z",
    haut: "#35BC80",
    bas: "#00A45C",
    opacite: 1,
  },
];

export default function Hero({
  chiffres = [],
}: {
  chiffres?: [string, string][];
}) {
  return (
    <section className="relative isolate overflow-hidden">
      {VISUEL === "photo" ? (
        <>
          {/* Photographie de fond, ancrée en bas : les crêtes restent visibles
              quelle que soit la hauteur du hero. */}
          <Image
            src="/hero-montagnes-v2.jpg"
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className="-z-30 object-cover object-bottom"
          />
          {/* Virage vers le vert de marque : la photo est bleue à l'origine. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-30 bg-[#0FA85F] opacity-55 mix-blend-color"
          />
          {/* Fondu vers le blanc en haut : le titre et le header restent lisibles
              sur fond clair, comme demandé. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-30"
            style={{
              background:
                "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.92) 26%, rgba(255,255,255,0.62) 48%, rgba(255,255,255,0.18) 74%, rgba(255,255,255,0) 100%)",
            }}
          />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 -z-30"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #F5FBF8 38%, #E2F6EC 68%, #96DFBB 87%, #00A45C 100%)",
          }}
        />
      )}

      <svg
        aria-hidden
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className={`absolute inset-0 -z-10 h-full w-full ${VISUEL === "photo" ? "hidden" : ""}`}
      >
        <defs>
          {CRETES.map((c, i) => (
            <linearGradient key={i} id={`crete-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c.haut} stopOpacity="0.12" />
              <stop offset="45%" stopColor={c.haut} stopOpacity="0.72" />
              <stop offset="100%" stopColor={c.bas} stopOpacity="1" />
            </linearGradient>
          ))}
        </defs>

        {CRETES.map((c, i) => (
          <path key={i} d={c.d} fill={`url(#crete-${i})`} opacity={c.opacite} />
        ))}
      </svg>

      {/* Hauteur réduite : le hero ne doit pas manger tout l'écran */}
      <div className="container-page relative grid min-h-[68svh] items-center gap-14 py-28 md:min-h-[72svh] md:py-32 lg:grid-cols-[1.05fr_minmax(0,360px)] lg:gap-20">
        <div>
        {/* Graisse 300 : à cette taille, le contraste vient de l'échelle, pas du gras. */}
        {/* text-balance répartit les lignes au lieu de laisser un mot orphelin :
            le serif étant plus large qu'Inter, une coupure forcée ne tient plus. */}
        {/* `min-h-[4lh]` réserve la hauteur de quatre lignes.
            Sans elle, le titre passe de trois à quatre lignes à l'arrivée de la
            police serif - la police de secours n'a pas les mêmes largeurs, donc
            pas la même césure. Tout le contenu suivant descendait alors de
            73 px, à lui seul 0,128 de décalage cumulé : au-dessus du seuil.
            Invisible en local, où la police vient du disque avant le rendu.
            L'unité `lh` vaut une hauteur de ligne : la réserve suit donc les
            trois tailles de titre sans avoir à les recalculer. */}
        <h1 className="text-ink-900 mb-6 max-w-[15ch] min-h-[4lh] text-[2.6rem] leading-[1.08] font-light tracking-[-0.012em] text-balance sm:text-6xl lg:text-[4.25rem]">
          {/* `break-normal` protège le mot qui porte la promesse : plutôt
              déborder un peu que livrer « exper-tise ». La césure automatique
              des titres a depuis été retirée globalement, ce garde-fou reste
              pour `overflow-wrap`. */}
          La seule{" "}
          <em className="font-bold break-normal">expertise</em> dont
          vous aurez besoin.
        </h1>

        {/* Le titre ne porte ni « ISO » ni « Tunisie » : ce sous-titre est le
            seul endroit visible de la page d'accueil à reprendre les termes que
            vise la stratégie de référencement. Ne pas l'en priver.
            « et à l'international » ajouté le 27/08/2026 : le cabinet ouvre son
            positionnement hors de Tunisie. L'ancrage local est conservé - le
            retirer aurait laissé la page d'accueil sans une seule occurrence de
            « Tunisie » au-dessus de la ligne de flottaison, alors que les
            fiches de normes et les titres de pages continuent de l'employer. */}
        <p className="mb-9 max-w-[38ch] text-lg leading-relaxed font-light text-ink-500 md:text-xl">
          Conseil, formation, audit et évaluation ISO en Tunisie et à
          l&apos;international, par des auditeurs certifiés.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {/* Action principale : aplat vert plein - l'affordance vient du contraste */}
          <Link
            href="/rendez-vous"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 font-semibold text-white shadow-[0_2px_12px_rgba(0,83,43,0.22)] transition hover:bg-brand-800 hover:shadow-[0_4px_18px_rgba(0,83,43,0.3)]"
          >
            Réserver un RDV
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>

          <Link
            href="/formations"
            className="group inline-flex items-center gap-2 rounded-full border border-ink-900/20 px-6 py-3.5 font-medium text-ink-900 transition hover:border-ink-900/45 hover:bg-white/60"
          >
            Voir les formations
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>

        </div>

        {/* Colonne de preuve - le premier chiffre domine, les autres l'appuient.
            Quatre chiffres de poids égal se neutralisent. */}
        {chiffres.length > 0 && (
          <aside className="rounded-bloc bg-white/62 p-7 shadow-[0_8px_32px_rgba(11,34,57,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] ring-1 ring-white/70 backdrop-blur-2xl backdrop-saturate-150 md:p-8">
            <dl>
              <div className="mb-6 border-b border-ink-900/10 pb-6">
                <dd className="mb-1 text-6xl leading-none font-bold tracking-tight text-ink-900 md:text-7xl">
                  <CompteurAnime valeur={chiffres[0][0]} />
                </dd>
                <dt className="text-[15px] leading-snug font-light text-ink-500">
                  {chiffres[0][1]}
                </dt>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {chiffres.slice(1, 4).map(([n, label]) => (
                  <div key={label}>
                    <dd className="text-2xl leading-none font-bold tracking-tight text-ink-900">
                      {n}
                    </dd>
                    <dt className="mt-1.5 text-xs leading-snug font-light text-ink-500">
                      {label}
                    </dt>
                  </div>
                ))}
              </div>
            </dl>
          </aside>
        )}
      </div>
    </section>
  );
}
