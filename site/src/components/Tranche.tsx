/**
 * Tranche de section pleine largeur.
 *
 * Remplace le rythme de blocs encastrés sur la page d'accueil. La différence
 * n'est pas cosmétique : un bloc arrondi posé sur un fond visible se lit comme
 * un objet parmi d'autres, alors qu'une bande qui va d'un bord à l'autre se lit
 * comme un chapitre. Sur une page d'accueil qui doit enchaîner six sujets, la
 * seconde lecture est la bonne - c'est le parti des pages de cabinet
 * (McKinsey, BCG) : le fond change, donc le sujet change.
 *
 * Le contenu reste contenu par `container-page` ; seul le fond va au bord.
 *
 * Les fonds colorés sont des dégradés et non des aplats. Sur une bande de
 * 700 px de haut, un aplat de vert saturé devient lourd ; un dégradé de deux
 * tons proches garde la couleur sans peser.
 */

const FONDS = {
  /** Blanc franc : les sections de contenu principal. */
  clair: "bg-surface",
  /** Gris très clair : sépare deux sections claires sans rupture de ton. */
  teinte: "bg-surface-2",
  /**
   * Vert de marque, dégradé du plus profond au plus clair. L'écart entre les
   * bornes est franc : trop resserré, le dégradé se lisait comme un aplat sali
   * plutôt que comme une intention. La borne claire s'arrête à #0B7A4D, qui
   * garde 5,6:1 avec du blanc - au-delà, le texte de la bande passait sous le
   * seuil dans le coin le plus clair.
   */
  vert: "bg-[linear-gradient(155deg,#02170E_0%,#064B30_48%,#0B7A4D_100%)] text-white/85",
  /** Encre : réservé aux ruptures fortes. */
  sombre: "bg-[linear-gradient(160deg,#0B2239_0%,#16374F_100%)] text-white/85",
} as const;

export default function Tranche({
  fond = "clair",
  children,
  className = "",
  id,
}: {
  fond?: keyof typeof FONDS;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${FONDS[fond]} ${className}`}>
      <div className="container-page py-16 md:py-24">{children}</div>
    </section>
  );
}

/**
 * En-tête de tranche centré, à la manière des pages de cabinet : surtitre
 * discret, titre, et une phrase. Centrer plutôt qu'aligner à gauche marque
 * l'entrée dans un nouveau chapitre.
 */
export function EnteteTranche({
  surtitre,
  titre,
  children,
  sombre = false,
}: {
  surtitre: string;
  titre: string;
  children?: React.ReactNode;
  sombre?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-[46rem] text-center md:mb-16">
      <p
        className={`mb-4 text-xs font-semibold tracking-[0.16em] uppercase ${
          sombre ? "text-white/60" : "text-brand-700"
        }`}
      >
        {surtitre}
      </p>
      <h2 className={`text-h2 mb-4 ${sombre ? "text-white" : ""}`}>{titre}</h2>
      {children && (
        <p className={`text-body-lg ${sombre ? "text-white/80" : "text-ink-500"}`}>
          {children}
        </p>
      )}
    </div>
  );
}
