import Link from "next/link";
import Image from "next/image";
import { getNormes } from "@/lib/content";

/** NAP - doit rester strictement identique au site, au Google Business Profile,
 *  à LinkedIn et aux annuaires (backlog E15-12). Adresse à confirmer : deux
 *  variantes figurent dans les annuaires existants. */
export const NAP = {
  nom: "Dougaz Multi Conseils",
  adresse: "Tunis, Tunisie", // ⚠️ adresse exacte à confirmer - backlog E19-01
  tel: "+216 28 701 729",
  telHref: "tel:+21628701729",
  // Boîte du domaine depuis le 16/11/2026 : l'adresse Gmail qui tenait lieu
  // de contact public disparaît avec elle (backlog E1-07, fermé).
  email: "contact@d-multiconseils.com",
};

const SERVICES = [
  ["Conseil & accompagnement", "/services/conseil-accompagnement"],
  ["Audit & évaluation", "/services/audit"],
  ["Formation", "/services/formation"],
  ["Veille normative", "/services/veille-normative"],
  ["Ressources et guides", "/ressources"],
  ["Actualités", "/actualites"],
];

/**
 * Pied de page clair.
 *
 * Il était en encre pleine, et l'encre arrivait juste après une bande verte :
 * la page se terminait sur deux masses sombres empilées, dont la seconde ne
 * disait rien de plus que la première. Le fond crème renvoie tout le poids
 * visuel au bloc d'action qui le précède - c'est lui qui doit retenir, pas le
 * pied de page.
 *
 * L'accroche en grand remplace le logo comme première chose lue. Un pied de
 * page de cabinet n'est pas un sommaire : c'est le dernier endroit où dire ce
 * qu'on fait, à quelqu'un qui a lu toute la page sans se décider.
 *
 * ── Contraste sur crème ───────────────────────────────────────────────────
 * Le crème est plus sombre que le blanc, donc tous les ratios baissent. Les
 * trois teintes employées ici restent au-dessus du seuil AA :
 *   ink-900  #0B2239 sur #F3F1EC → 14,2:1   accroche, intertitres
 *   ink-500  #475569 sur #F3F1EC →  6,9:1   liens et texte courant
 *   brand-700 #00733C sur #F3F1EC →  5,2:1   survol et coordonnées
 * Ne pas y poser `ink-300`, calibré pour le blanc, ni `brand-500`, qui n'y
 * tient que 2,2:1.
 *
 * Le logo passe en version encre : `logo-dmc-blanc.png` disparaîtrait.
 */
export default async function Footer() {
  // La liste des normes vient du CMS : ajouter une norme l'ajoute au footer,
  // donc au maillage interne, sans toucher au code.
  const normes = await getNormes();

  return (
    <footer className="bg-creme text-ink-500">
      {/* `container-large` et non `container-page` : un pied de page étale des
          listes courtes, il n'a pas à tenir dans la colonne de lecture de
          1200 px. Et c'est la même gouttière que le bloc d'action juste
          au-dessus, ce qui aligne l'accroche sur son titre. */}
      <div className="container-large py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1.4fr] md:gap-14 lg:gap-20">
          <p className="text-h2 max-w-[15ch] text-ink-900 text-balance">
            Accompagner les organisations vers la certification, depuis 2009.
          </p>

          <div>
            <h2 className="mb-5 text-xs font-semibold tracking-[0.14em] text-ink-900 uppercase">
              Services
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              {SERVICES.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-brand-700">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-semibold tracking-[0.14em] text-ink-900 uppercase">
              Normes accompagnées
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-3 md:grid-cols-2">
              {normes.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/normes/${n.slug}`}
                    className="transition-colors hover:text-brand-700"
                  >
                    {n.code}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Coordonnées et mentions sur une même ligne au-delà du téléphone :
            ce sont les informations qu'on cherche, pas celles qu'on lit. */}
        <div className="mt-14 flex flex-col gap-8 border-t border-ink-900/10 pt-10 md:mt-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Image
              src="/brand/logo-dmc-ink.png"
              alt="Dougaz Multi Conseils"
              width={160}
              height={70}
              className="mb-5 h-9 w-auto"
            />
            <address className="text-sm leading-relaxed not-italic">
              {NAP.nom} &middot; {NAP.adresse}
              <br />
              <a
                href={NAP.telHref}
                className="text-brand-700 transition-colors hover:text-brand-800 hover:underline"
              >
                {NAP.tel}
              </a>
              {" · "}
              <a
                href={`mailto:${NAP.email}`}
                className="text-brand-700 transition-colors hover:text-brand-800 hover:underline"
              >
                {NAP.email}
              </a>
            </address>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span>© {new Date().getFullYear()} Dougaz Multi Conseils</span>
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-brand-700 hover:underline"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="transition-colors hover:text-brand-700 hover:underline"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
