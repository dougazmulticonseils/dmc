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
      className={`group relative flex flex-col justify-end overflow-hidden rounded-bloc p-7 md:p-9 ${className}`}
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
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,32,22,0.25) 0%, rgba(6,32,22,0.62) 45%, rgba(4,24,16,0.88) 100%)",
            }}
          />
        </>
      )}

      <div className="relative">
        <p
          className={`mb-3 text-xs font-semibold tracking-[0.14em] uppercase ${
            sombre ? "text-white/70" : "text-brand-800/70"
          }`}
        >
          {carte.surtitre}
        </p>

        <h3
          className={`mb-3 leading-[1.15] font-semibold tracking-tight ${
            grande ? "text-3xl md:text-[2.5rem]" : "text-2xl md:text-3xl"
          } ${sombre ? "text-white" : "text-ink-900"}`}
        >
          <Link href={carte.href} className="after:absolute after:inset-0">
            {carte.titre}
          </Link>
        </h3>

        <p
          className={`mb-7 max-w-[46ch] text-[15px] font-light ${
            sombre ? "text-white/80" : "text-ink-700"
          }`}
        >
          {carte.resume}
        </p>

        {/* Lien souligné plutôt que pilule pleine. Sur une carte à fond
            photographique, un bouton opaque ajoute une surface de plus à un
            visuel déjà chargé ; le trait suffit à dire qu'on peut cliquer.
            Le vert vif n'apparaît qu'au survol - il devient alors le seul
            élément coloré de la carte, donc le point de mire.
            `border-b` et non `underline` : le trait se place où on veut, garde
            son épaisseur quel que soit le corps, et s'anime proprement. */}
        <span
          className={`inline-flex w-fit items-center gap-2.5 border-b-2 pb-1.5 text-sm font-semibold transition-colors duration-200 ${
            sombre
              ? "border-white/70 text-white group-hover:border-brand-500 group-hover:text-brand-500"
              : "border-ink-900/60 text-ink-900 group-hover:border-brand-600 group-hover:text-brand-600"
          }`}
        >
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
