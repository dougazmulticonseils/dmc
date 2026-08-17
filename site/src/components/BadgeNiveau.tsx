/**
 * Médaillon de niveau d'une formation.
 *
 * Repris du vocabulaire des badges de certification professionnelle : disque
 * bordé, moitié haute claire portant la marque, moitié basse teintée portant
 * l'intitulé. Ce n'est pas décoratif - un catalogue de quinze formations sans
 * hiérarchie visible se lit comme une liste indifférenciée, et le visiteur ne
 * sait pas par où entrer.
 *
 * La progression des couleurs porte le sens : neutre pour les fondamentaux,
 * encre pour l'avancé, vert de marque pour ce que personne d'autre ne propose.
 * Chaque couple fond + texte est vérifié - blanc sur gris 7,5:1, blanc sur
 * encre 15:1, encre sur vert 6:1.
 */

export type Niveau = "basique" | "avancee" | "rare";

/**
 * `bord` et `marque` sont distincts à dessein : un contour est un élément
 * graphique, qui n'exige que 3:1, tandis que le sigle est du texte et en exige
 * 4,5:1. Les confondre faisait tomber le vert de marque à 3,26:1 sur blanc.
 */
const NIVEAUX: Record<
  Niveau,
  { libelle: string; fond: string; texte: string; bord: string; marque: string }
> = {
  // « Initiation » plutôt que « Fondamentaux » : douze caractères sans espace ne
  // peuvent pas se couper et débordaient du disque. Un libellé de médaillon doit
  // tenir sur une ligne, ou contenir une espace pour se replier.
  basique: {
    libelle: "Initiation",
    fond: "#475569",
    texte: "#ffffff",
    bord: "#475569",
    marque: "#475569", // 7,5:1 sur blanc
  },
  avancee: {
    libelle: "Avancé",
    fond: "#0b2239",
    texte: "#ffffff",
    bord: "#0b2239",
    marque: "#0b2239", // 15:1
  },
  rare: {
    libelle: "Expertise rare",
    fond: "#00bf63",
    texte: "#04301e",
    bord: "#00a455", // contour : 3,3:1, suffisant pour un tracé
    marque: "#00733c", // sigle : 5,7:1, requis pour du texte
  },
};

export function libelleNiveau(n: Niveau | undefined) {
  return NIVEAUX[n ?? "basique"].libelle;
}

export default function BadgeNiveau({
  niveau,
  taille = 84,
}: {
  niveau: Niveau | undefined;
  taille?: number;
}) {
  const n = NIVEAUX[niveau ?? "basique"];

  return (
    <span
      // Le médaillon est décoratif : le niveau est déjà énoncé en toutes lettres
      // dans le texte de la carte. L'annoncer deux fois alourdirait la lecture
      // au lecteur d'écran sans rien apprendre.
      aria-hidden
      className="flex shrink-0 flex-col overflow-hidden rounded-full border-2 bg-white select-none"
      style={{ width: taille, height: taille, borderColor: n.bord }}
    >
      <span
        className="flex flex-1 items-end justify-center pb-[6%] text-[0.62rem] font-bold tracking-[0.12em]"
        style={{ color: n.marque }}
      >
        DMC
      </span>
      <span
        // `hyphens-auto` et `break-words` : filet pour un libellé plus long
        // ajouté plus tard - il se coupera au lieu d'être rogné par le disque.
        className="flex flex-1 items-center justify-center px-1.5 text-center text-[0.56rem] leading-[1.15] font-semibold tracking-[0.04em] break-words hyphens-auto uppercase"
        style={{ background: n.fond, color: n.texte }}
      >
        {n.libelle}
      </span>
    </span>
  );
}
