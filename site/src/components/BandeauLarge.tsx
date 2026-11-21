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
 * Elle est posée dans la largeur du contenu et arrondie, comme BandeauAction :
 * les deux se lisent comme des objets, quand les `Tranche` qui les entourent
 * vont d'un bord à l'autre et se lisent comme des chapitres.
 *
 * Le fond est l'encre verte de la charte (`--color-brand-encre`), pas le
 * dégradé des tranches : un aplat très sombre laisse le titre porter seul, et
 * distingue cette bande de renvoi de l'appel à l'action de fin de page.
 */
export default function BandeauLarge({
  surtitre,
  titre,
  children,
  href,
  action,
}: {
  surtitre?: string;
  titre: string;
  children: React.ReactNode;
  href: string;
  action: string;
}) {
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="container-page">
        <div className="rounded-bloc grid gap-8 bg-brand-encre px-7 py-10 md:grid-cols-2 md:gap-14 md:px-14 md:py-14">
          <div>
            {surtitre && (
              <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-white/55 uppercase">
                {surtitre}
              </p>
            )}
            <h2 className="text-h2 max-w-[16ch] text-white text-balance">{titre}</h2>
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
