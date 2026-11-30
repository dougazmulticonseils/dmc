import Link from "next/link";
import Image from "next/image";
import { LienPilule } from "@/components/Bloc";

/**
 * Bande horizontale sombre : un titre, une explication, une action.
 *
 * Format emprunté aux pages de cabinet : le titre occupe la moitié gauche en
 * grand, le texte et le bouton se rangent à droite. L'intérêt n'est pas
 * décoratif - une bande de cette hauteur se traverse en une seule fixation,
 * là où un bloc centré impose trois arrêts successifs. On l'emploie pour les
 * renvois, pas pour les chapitres : elle annonce qu'il y a autre chose à voir
 * ailleurs, sans prétendre le résumer.
 *
 * Elle est posée dans la largeur du contenu et arrondie : elle se lit comme un
 * objet, quand les `Tranche` qui l'entourent vont d'un bord à l'autre et se
 * lisent comme des chapitres.
 *
 * Le fond est l'encre verte de la charte (`--color-brand-encre`), pas le
 * dégradé des tranches : un aplat très sombre laisse le titre porter seul, et
 * distingue cette bande de renvoi de l'appel à l'action de fin de page.
 */

export interface LienSpotlight {
  libelle: string;
  href: string;
}

/**
 * Barre de raccourcis posée au-dessus de la bande.
 *
 * Un libellé fixe, puis des liens. Le libellé n'est pas cliquable et reste en
 * gris : c'est une étiquette de rubrique, pas une destination, et le lecteur
 * doit le voir d'emblée pour ne pas essayer de cliquer dessus.
 *
 * Les liens sont soulignés au repos, ce qui est inhabituel sur ce site. C'est
 * voulu : sur une barre blanche posée sur fond blanc, sans trait ni couleur,
 * rien ne dirait que ces mots mènent quelque part. Le survol ne fait que
 * passer le tout au vert de marque.
 *
 * `ring` plutôt qu'une ombre seule : l'ombre suffit sur un écran calibré, pas
 * sur un écran bon marché ou en plein soleil, où la barre disparaîtrait dans
 * le blanc de la page.
 */
function BarreSpotlight({
  label,
  liens,
}: {
  label: string;
  liens: LienSpotlight[];
}) {
  return (
    <div className="mb-12 flex justify-center md:mb-16">
      <nav
        aria-label={label}
        className="rounded-card ring-ink-900/8 bg-surface flex flex-wrap items-center justify-center gap-x-7 gap-y-3 px-7 py-4 shadow-[0_2px_20px_rgba(11,34,57,0.07)] ring-1"
      >
        <span className="text-ink-500 text-[11px] font-semibold tracking-[0.14em] uppercase">
          {label}
        </span>
        {liens.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="text-ink-900 decoration-ink-900/35 hover:text-brand-700 hover:decoration-brand-700 text-[11px] font-semibold tracking-[0.14em] underline underline-offset-[5px] transition-colors uppercase"
          >
            {l.libelle}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export interface LogoBandeau {
  src: string;
  /** Texte de remplacement. Un logo porte un nom : il n'est pas décoratif. */
  alt: string;
  /**
   * Le fichier est-il déjà blanc ?
   *
   * Si oui il est posé tel quel. Sinon il passe par
   * `grayscale → invert → mix-blend-screen`, et l'ordre compte :
   *
   *   grayscale  les couleurs de marque deviennent des gris
   *   invert     le fond blanc devient noir, les gris deviennent clairs
   *   screen     le noir ne dépose rien, le vert du bloc reste visible dessous
   *
   * Sans la dernière étape on obtiendrait un rectangle noir ; sans les deux
   * premières, un rectangle blanc. C'est le seul moyen d'obtenir du blanc et
   * des nuances de blanc à partir d'un logo fourni sur fond blanc opaque, sans
   * détourer chaque fichier à la main.
   */
  blanc?: boolean;
}

/**
 * Rangée de logos, en remplacement du paragraphe.
 *
 * Les hauteurs sont égalisées à l'œil et non au pixel : deux logos de même
 * hauteur ne pèsent pas pareil selon qu'ils portent une signature ou non.
 */
function RangeeLogos({ logos }: { logos: LogoBandeau[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-10 gap-y-7 md:gap-x-14">
      {logos.map((l) => (
        <li key={l.src}>
          <Image
            src={l.src}
            alt={l.alt}
            width={420}
            height={180}
            className={`h-8 w-auto md:h-10 ${l.blanc ? "" : "mix-blend-screen"}`}
            style={
              l.blanc
                ? undefined
                : { filter: "grayscale(1) invert(1) brightness(1.06)" }
            }
          />
        </li>
      ))}
    </ul>
  );
}

export default function BandeauLarge({
  surtitre,
  titre,
  children,
  href,
  action,
  spotlight,
  logos,
}: {
  surtitre?: string;
  titre: string;
  /** Le texte de la colonne de droite. Ignoré si `logos` est fourni. */
  children?: React.ReactNode;
  href: string;
  action: string;
  /** Barre de raccourcis au-dessus de la bande. */
  spotlight?: { label: string; liens: LienSpotlight[] };
  /** Rangée de logos à la place du texte. */
  logos?: LogoBandeau[];
}) {
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="container-page">
        {spotlight && (
          <BarreSpotlight label={spotlight.label} liens={spotlight.liens} />
        )}

        <div className="rounded-bloc bg-brand-encre grid gap-8 px-7 py-10 md:grid-cols-2 md:gap-14 md:px-14 md:py-14">
          <div>
            {surtitre && (
              <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-white/55 uppercase">
                {surtitre}
              </p>
            )}
            {/* 20ch et non 16 : à 16, un titre d'une cinquantaine de signes
                se cassait en quatre lignes dans une colonne qui en tenait
                deux, et la moitié droite de la colonne restait vide. */}
            <h2 className="text-h2 max-w-[20ch] text-balance text-white">{titre}</h2>
          </div>

          {/* `justify-between` plutôt qu'une marge fixe : le bouton se cale en
              bas de la colonne quelle que soit la longueur du texte, donc
              toujours à la hauteur du bas du titre. */}
          <div className="flex flex-col justify-between gap-7">
            {logos ? (
              <RangeeLogos logos={logos} />
            ) : (
              <p className="text-body-lg max-w-[46ch] text-white/80">{children}</p>
            )}
            <div className="md:self-end">
              {/* `clair` : sur ce fond, le vert foncé du bouton par défaut
                  disparaîtrait. Le vert du logo sur texte encre mesure 6:1. */}
              <LienPilule href={href} clair>
                {action}
              </LienPilule>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
