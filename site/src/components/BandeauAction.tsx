import Image from "next/image";
import { LienPilule } from "@/components/Bloc";

/**
 * Appel à l'action de fin de page, en bloc image.
 *
 * Remplace la tranche verte pleine largeur et centrée qui occupait cette place.
 * Le changement n'est pas qu'une affaire de goût : une bande centrée fait lire
 * le titre, la phrase et le bouton en trois temps verticaux, et le bouton
 * arrive après que l'œil a déjà quitté la page. Aligné à gauche dans une
 * colonne étroite, l'ensemble se lit d'un seul mouvement, et la photo donne à
 * la fin de page le poids que le dégradé seul n'avait pas.
 *
 * Deux contraintes tiennent la composition :
 *
 * — **Le bloc est posé, pas collé au bord.** Il garde les gouttières de
 *   `container-page` et le rayon `--radius-bloc`. C'est ce qui le distingue des
 *   `Tranche` au-dessus : celles-ci vont d'un bord à l'autre et se lisent comme
 *   des chapitres ; celui-ci est un objet, et c'est le dernier de la page.
 *
 * — **La photo passe sous un voile vert.** Le fichier d'origine est dominé par
 *   le bleu des écrans, qui entrait en concurrence avec le vert de marque. Le
 *   voile en `multiply` ramène toute l'image dans la gamme du cabinet sans
 *   détourage ni retouche, et assombrit assez pour qu'aucun reflet clair ne
 *   vienne manger la jointure avec la colonne de texte.
 *
 * Pour changer la photo, une seule ligne : `PHOTO` ci-dessous.
 */
const PHOTO = "/photos/services/conseil.jpg";

/** Même dégradé que la tranche verte qu'il remplace : la page garde sa gamme,
 *  seule la mise en page change. Bornes reprises de Tranche.tsx. */
const VERT = "linear-gradient(155deg,#02170E 0%,#064B30 55%,#0B7A4D 100%)";

export default function BandeauAction() {
  return (
    <section className="bg-surface pt-16 pb-16 md:pt-24 md:pb-20">
      <div className="container-page">
        <div className="rounded-bloc grid overflow-hidden md:grid-cols-2">
          {/* Colonne de texte. L'ordre du DOM la place en premier : sur
              téléphone, le visiteur doit lire la proposition avant de voir
              l'image, pas l'inverse. */}
          <div
            className="flex flex-col justify-center px-7 py-12 md:px-12 md:py-16 lg:px-14 lg:py-20"
            style={{ background: VERT }}
          >
            <h2 className="text-h2 mb-4 max-w-[18ch] text-white text-balance">
              Un projet de certification ?
            </h2>
            <p className="text-body-lg mb-9 max-w-[38ch] text-white/80">
              Décrivez-nous votre situation et l&apos;échéance visée. Nous
              revenons vers vous sous 48 heures ouvrées.
            </p>
            {/* `clair` : le vert foncé du bouton par défaut se confondrait avec
                le fond de la colonne. Le vert du logo sur texte encre s'en
                détache et mesure 6:1 (voir Bloc.tsx). */}
            <div>
              <LienPilule href="/devis" clair>
                Demander un devis
              </LienPilule>
            </div>
          </div>

          {/* Colonne image. Hauteur minimale explicite : `fill` ne mesure rien
              par lui-même, et sans elle la colonne s'effondrerait à zéro sur
              téléphone, où la grille n'a plus de jumelle pour lui donner sa
              hauteur. */}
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
        </div>
      </div>
    </section>
  );
}
