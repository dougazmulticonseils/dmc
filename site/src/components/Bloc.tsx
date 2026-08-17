import Link from "next/link";

/**
 * Bloc de section encastré - rythme repris de la page d'accueil de BCG :
 * le fond de page reste visible autour de chaque bloc arrondi, ce qui découpe
 * la lecture en unités nettes au lieu d'un empilement de bandes pleine largeur.
 */

const FONDS = {
  clair: "bg-surface",
  teinte: "bg-brand-50",
  sombre: "bg-ink-900 text-white/75",
  vert: "bg-[#065334] text-white/80",
} as const;

export function Bloc({
  fond = "clair",
  children,
  className = "",
}: {
  fond?: keyof typeof FONDS;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className="mx-auto max-w-360 px-3 pb-3 md:px-5 md:pb-5">
      <div
        className={`rounded-bloc px-6 py-14 md:px-12 md:py-20 ${FONDS[fond]} ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

/** Surtitre en capitales - repère de section, systématique chez BCG. */
export function Surtitre({
  children,
  sombre = false,
}: {
  children: React.ReactNode;
  sombre?: boolean;
}) {
  return (
    <p
      className={`mb-4 text-xs font-semibold tracking-[0.14em] uppercase ${
        sombre ? "text-white/55" : "text-brand-700"
      }`}
    >
      {children}
    </p>
  );
}

/**
 * Flèche dessinée - remplace le glyphe « → », dont le dessin varie d'une police
 * à l'autre et paraît générique. Trait fin, pointe courte, et la hampe s'allonge
 * au survol plutôt que de simplement se déplacer.
 */
export function Fleche({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 12"
      width="20"
      height="12"
      fill="none"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <path
        d="M0 6h17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="origin-left transition-transform duration-300 group-hover:scale-x-125"
      />
      <path
        d="M12.5 1.2L17.3 6l-4.8 4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </svg>
  );
}

/**
 * Bouton pilule - action secondaire de chaque bloc.
 *
 * ⚠️ Contraste : blanc sur le vert du logo (#00BF63) mesure 2,4:1, contre 4,5:1
 * exigés par WCAG AA. Choix assumé du client (06/08/2026) pour garder la teinte
 * exacte du logo. Deux sorties possibles si un audit d'accessibilité le relève :
 * - repasser le texte en #04301E (6:1), ou
 * - garder le texte blanc et foncer le fond à #008544 (4,7:1).
 */
export function LienPilule({
  href,
  children,
  clair = false,
}: {
  href: string;
  children: React.ReactNode;
  /**
   * Sur fond sombre ou vert. Le vert foncé du bouton se confondait avec la
   * bande verte : l'action principale de la page devenait invisible. Le vert
   * du logo avec du texte encre s'en détache, et mesure 6:1.
   */
  clair?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        clair
          ? "bg-brand-500 text-brand-encre hover:bg-brand-300"
          : "bg-brand-700 text-white hover:bg-brand-800"
      }`}
    >
      {children}
      <Fleche />
    </Link>
  );
}
