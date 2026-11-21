import Image from "next/image";
import { LienPilule } from "@/components/Bloc";

/**
 * Appel à l'action de fin de page, soudé au pied de page.
 *
 * Remplace la tranche verte pleine largeur et centrée qui occupait cette place.
 * Le changement n'est pas qu'une affaire de goût : une bande centrée fait lire
 * le titre, la phrase et le bouton en trois temps verticaux, et le bouton
 * arrive après que l'œil a déjà quitté la page. Aligné à gauche dans une
 * colonne étroite, l'ensemble se lit d'un seul mouvement, et la photo donne à
 * la fin de page le poids que le dégradé seul n'avait pas.
 *
 * ── Bord à bord, et sans espace sous lui ──────────────────────────────────
 * Le bloc a d'abord été posé dans la colonne de 1200 px, arrondi, avec du
 * blanc autour. Il se lisait alors comme un objet de plus, suivi d'un pied de
 * page séparé : deux fins de page à la file. Allant d'un bord à l'autre et
 * collé au crème qui le suit, il devient le haut du pied de page - une seule
 * fin, en deux temps.
 *
 * D'où l'absence de `container-page`, de rayon et de marge basse : chacun des
 * trois rouvrirait la couture. Le texte, lui, reprend la gouttière de
 * `container-large`, celle du pied de page : les deux blocs s'alignent sur la
 * même verticale, c'est ce qui les fait lire comme un seul.
 *
 * ── La photo passe sous un voile vert ─────────────────────────────────────
 * Le fichier d'origine est dominé par le bleu des écrans, qui entrait en
 * concurrence avec le vert de marque. Le voile en `multiply` ramène toute
 * l'image dans la gamme du cabinet sans détourage ni retouche.
 *
 * Pour changer la photo, une seule ligne : `PHOTO` ci-dessous.
 */
const PHOTO = "/photos/services/conseil.jpg";

/** Même dégradé que la tranche verte qu'il remplace : la page garde sa gamme,
 *  seule la mise en page change. Bornes reprises de Tranche.tsx. */
const VERT = "linear-gradient(155deg,#02170E 0%,#064B30 55%,#0B7A4D 100%)";

/** Gouttière de `container-large`, recopiée ici parce qu'une colonne de grille
 *  ne peut pas hériter du conteneur : c'est elle qui aligne le titre sur
 *  l'accroche du pied de page, juste en dessous. */
const GOUTTIERE = "clamp(1.25rem, 5vw, 5.5rem)";

export default function BandeauAction() {
  return (
    <section className="grid md:grid-cols-2">
      {/* Colonne de texte. L'ordre du DOM la place en premier : sur téléphone,
          le visiteur doit lire la proposition avant de voir l'image. */}
      <div
        className="flex flex-col justify-center py-14 md:py-20 lg:py-24"
        style={{
          background: VERT,
          paddingInlineStart: GOUTTIERE,
          paddingInlineEnd: "clamp(1.25rem, 4vw, 3.5rem)",
        }}
      >
        <h2 className="text-h2 mb-4 max-w-[18ch] text-balance text-white">
          Un projet de certification ?
        </h2>
        <p className="text-body-lg mb-9 max-w-[38ch] text-white/80">
          Décrivez-nous votre situation et l&apos;échéance visée. Nous revenons
          vers vous sous 48 heures ouvrées.
        </p>
        {/* `clair` : le vert foncé du bouton par défaut se confondrait avec le
            fond de la colonne. Le vert du logo sur texte encre mesure 6:1
            (voir Bloc.tsx). */}
        <div>
          <LienPilule href="/devis" clair>
            Demander un devis
          </LienPilule>
        </div>
      </div>

      {/* Colonne image. Hauteur minimale explicite : `fill` ne mesure rien par
          lui-même, et sans elle la colonne s'effondrerait à zéro sur téléphone,
          où la grille n'a plus de jumelle pour lui donner sa hauteur. */}
      <div className="relative min-h-[14rem] md:min-h-[26rem]">
        <Image
          src={PHOTO}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-multiply"
          style={{ background: "#0A5332", opacity: 0.55 }}
        />
        {/* Fondu vers la colonne de texte : sans lui, la jointure entre le
            dégradé et la photo est une ligne droite nette, qui trahit le
            montage. Uniquement à partir de `md`, seule largeur où les deux
            colonnes se touchent par le côté. */}
        <div
          aria-hidden
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg,#02170E 0%,rgba(2,23,14,0.35) 18%,rgba(2,23,14,0) 42%)",
          }}
        />
      </div>
    </section>
  );
}
