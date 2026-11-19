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

export default async function Footer() {
  // La liste des normes vient du CMS : ajouter une norme l'ajoute au footer,
  // donc au maillage interne, sans toucher au code.
  const normes = await getNormes();

  return (
    // Sur fond sombre, le gris atténué doit être clair : `ink-300` est calibré
    // pour le texte sur blanc et tombe à 3,4:1 ici.
    <footer className="bg-ink-900 text-white/72">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div>
          <Image
            src="/brand/logo-dmc-blanc.png"
            alt="Dougaz Multi Conseils"
            width={160}
            height={70}
            className="mb-5 h-10 w-auto"
          />
          <address className="text-sm not-italic leading-relaxed">
            {NAP.nom}
            <br />
            {NAP.adresse}
            <br />
            <a href={NAP.telHref} className="text-brand-500 hover:underline">
              {NAP.tel}
            </a>
            <br />
            <a href={`mailto:${NAP.email}`} className="text-brand-500 hover:underline">
              {NAP.email}
            </a>
          </address>
          <p className="mt-4 text-sm">
            Cabinet de conseil, formation et audit - depuis 2009.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            Services
          </h2>
          <ul className="space-y-2 text-sm">
            {SERVICES.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            Normes accompagnées
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
            {normes.map((n) => (
              <li key={n.slug}>
                <Link
                  href={`/normes/${n.slug}`}
                  className="hover:text-white hover:underline"
                >
                  {n.code}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-sm">
          <span>© {new Date().getFullYear()} Dougaz Multi Conseils</span>
          <Link href="/mentions-legales" className="hover:text-white hover:underline">
            Mentions légales
          </Link>
          <Link href="/confidentialite" className="hover:text-white hover:underline">
            Politique de confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
