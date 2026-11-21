import Link from "next/link";
import Image from "next/image";
import { Fleche } from "@/components/Bloc";

/**
 * Deux formats de cartes repris de la page d'accueil de BCG.
 *
 * Chaque carte accepte une photo. À défaut, elle retombe sur un dégradé de la
 * palette - la structure ne bouge pas, le texte reste posé sur un fond lisible.
 *
 * Photos : l'accord du client figurant sur le filigrane est acquis. Des versions
 * sans filigrane seront fournies avant le déploiement - il suffira de remplacer
 * les fichiers dans /public/photos, les chemins ne changent pas (backlog E17-02).
 */

/* ------------------------------------------------------------------ */
/*  Mosaïque - 1 grande carte + 2 empilées (format « normes »)         */
/* ------------------------------------------------------------------ */

const FONDS_MOSAIQUE = [
  {
    style: {
      background: "linear-gradient(145deg, #0B2239 0%, #10432F 52%, #17734A 100%)",
    },
    sombre: true,
  },
  {
    style: {
      background: "linear-gradient(145deg, #FFFFFF 0%, #DFF5E9 55%, #8FDCB7 100%)",
    },
    sombre: false,
  },
  {
    style: {
      background: "linear-gradient(145deg, #FFFFFF 0%, #E6EEF3 55%, #B7CBD8 100%)",
    },
    sombre: false,
  },
];

export interface CarteMosaique {
  surtitre: string;
  titre: string;
  resume: string;
  href: string;
  action: string;
  /** Photo de fond. Le texte passe alors en blanc sur voile sombre. */
  image?: string;
}

export function MosaiqueNormes({ cartes }: { cartes: CarteMosaique[] }) {
  if (cartes.length === 0) return null;
  const [principale, ...secondaires] = cartes;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <CarteMosaiqueBloc
        carte={principale}
        fond={FONDS_MOSAIQUE[0]}
        className="min-h-[380px] lg:min-h-[520px]"
        grande
      />
      <div className="grid gap-5">
        {secondaires.slice(0, 2).map((c, i) => (
          <CarteMosaiqueBloc
            key={c.href}
            carte={c}
            fond={FONDS_MOSAIQUE[i + 1] ?? FONDS_MOSAIQUE[1]}
            className="min-h-[250px]"
          />
        ))}
      </div>
    </div>
  );
}

function CarteMosaiqueBloc({
  carte,
  fond,
  className = "",
  grande = false,
}: {
  carte: CarteMosaique;
  fond: (typeof FONDS_MOSAIQUE)[number];
  className?: string;
  grande?: boolean;
}) {
  // Une photo impose du texte clair : le voile sombre garantit le contraste
  // quel que soit le contenu de l'image.
  const sombre = carte.image ? true : fond.sombre;

  return (
    <article
      /* `carte-depoli` n'est posée que sur les cartes à photo : le voile dépoli
         n'a rien à flouter sur un dégradé, et ces cartes-là portent déjà du
         texte encre sur fond clair. Tout le comportement vit dans globals.css,
         sous `(hover: hover)` - voir l'explication qui y est jointe. */
      className={`group relative flex flex-col justify-end overflow-hidden rounded-bloc p-7 md:p-9 ${
        carte.image ? "carte-depoli" : ""
      } ${className}`}
      style={carte.image ? undefined : fond.style}
    >
      {carte.image && (
        <>
          <Image
            src={carte.image}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="depoli-photo object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="depoli-ombre absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,32,22,0.25) 0%, rgba(6,32,22,0.62) 45%, rgba(4,24,16,0.88) 100%)",
            }}
          />
          {/* Le panneau. L'opacité porte le contraste, le flou n'est qu'un
              ornement : si `backdrop-filter` n'est pas servi, il reste un
              blanc translucide où l'encre tient ses 12:1. */}
          <div
            aria-hidden
            className="depoli-voile absolute inset-0 bg-white/82 backdrop-blur-xl"
          />
        </>
      )}

      <div className="relative">
        <p
          className={`depoli-attenue mb-3 text-xs font-semibold tracking-[0.14em] uppercase ${
            sombre ? "text-white/70" : "text-brand-800/70"
          }`}
        >
          {carte.surtitre}
        </p>

        <h3
          className={`depoli-encre mb-3 leading-[1.15] font-semibold tracking-tight ${
            grande ? "text-3xl md:text-[2.5rem]" : "text-2xl md:text-3xl"
          } ${sombre ? "text-white" : "text-ink-900"}`}
        >
          <Link href={carte.href} className="after:absolute after:inset-0">
            {carte.titre}
          </Link>
        </h3>

        {/* Résumé et action ne se montrent qu'au survol sur les cartes à photo.
            Au repos, la carte tient en deux lignes - un code de norme et un
            intitulé - et c'est assez pour choisir. Le détail arrive quand on
            s'y attarde, ce qui est précisément le moment où on le lira.

            Sur écran tactile, rien de tout cela ne s'applique : voir la règle
            `(hover: hover)` dans globals.css. */}
        <p
          className={`depoli-detail depoli-attenue mb-7 max-w-[46ch] text-[15px] font-light ${
            sombre ? "text-white/80" : "text-ink-700"
          }`}
        >
          {carte.resume}
        </p>

        {/* Pilule pleine et non plus lien souligné. Le trait se justifiait
            quand l'action était visible en permanence sur un visuel déjà
            chargé ; sous le panneau dépoli, la carte est devenue calme et
            l'action doit en être le seul point d'appui.
            `brand-700` sur blanc : 5,7:1 avec le texte blanc dessus. */}
        <span className="depoli-detail bg-brand-700 inline-flex w-fit items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white">
          {carte.action}
          <Fleche />
        </span>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Carte portrait à étiquette (format « formations »)                 */
/* ------------------------------------------------------------------ */

const FONDS_PORTRAIT = [
  "linear-gradient(160deg, #0B2239 0%, #14503C 60%, #1E7A50 100%)",
  "linear-gradient(160deg, #124A3A 0%, #1E7A50 55%, #4FC08C 100%)",
  "linear-gradient(160deg, #0E3B44 0%, #176C63 55%, #3FAF93 100%)",
  "linear-gradient(160deg, #1B3A2C 0%, #2E6B4A 55%, #6BC496 100%)",
];

export interface CartePortrait {
  etiquette: string;
  meta: string;
  titre: string;
  href: string;
  image?: string;
}

export function CartesFormations({ cartes }: { cartes: CartePortrait[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cartes.map((c, i) => (
        <li key={c.href}>
          <article
            className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-bloc p-4"
            style={
              c.image
                ? undefined
                : { background: FONDS_PORTRAIT[i % FONDS_PORTRAIT.length] }
            }
          >
            {c.image && (
              <>
                <Image
                  src={c.image}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-b from-[#06201655] via-[#06201633] to-[#04180F55]"
                />
              </>
            )}

            <span className="relative w-fit rounded-md bg-ink-900/75 px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-white uppercase backdrop-blur-sm">
              {c.etiquette}
            </span>

            <div className="relative rounded-card bg-white/90 p-5 backdrop-blur-md transition group-hover:bg-white">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.1em] text-ink-500 uppercase">
                {c.meta}
              </p>
              <h3 className="text-xl leading-snug font-semibold text-ink-900">
                <Link href={c.href} className="after:absolute after:inset-0">
                  {c.titre}
                </Link>
              </h3>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
