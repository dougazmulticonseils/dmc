import Link from "next/link";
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

export default function BandeauLarge({
  surtitre,
  titre,
  children,
  href,
  action,
  spotlight,
}: {
  surtitre?: string;
  titre: string;
  children: React.ReactNode;
  href: string;
  action: string;
  /** Barre de raccourcis au-dessus de la bande. */
  spotlight?: { label: string; liens: LienSpotlight[] };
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
            <p className="text-body-lg max-w-[46ch] text-white/80">{children}</p>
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
