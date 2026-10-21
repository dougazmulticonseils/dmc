import Link from "next/link";

/**
 * Page 404 (backlog E5-21).
 * Elle ne se contente pas d'annoncer l'erreur : elle renvoie vers les clusters
 * du site, pour qu'un visiteur arrivé sur une URL périmée retrouve son chemin.
 */
export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70svh] flex-col justify-center py-24">
      <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
        Erreur 404
      </p>
      <h1 className="text-h1 mb-5 max-w-[28ch] text-balance">Cette page n&apos;existe pas</h1>
      <p className="prose-col text-body-lg mb-10">
        Le lien est peut-être périmé, ou l&apos;adresse comporte une erreur. Voici par
        où reprendre.
      </p>

      <ul className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {[
          ["Les normes", "Les 9 référentiels que nous accompagnons", "/normes"],
          ["Les formations", "Le catalogue complet", "/formations"],
          ["Le cabinet", "Qui nous sommes depuis 2009", "/a-propos"],
          ["Nous contacter", "Par téléphone ou par écrit", "/contact"],
        ].map(([titre, desc, href]) => (
          <li
            key={href}
            className="group relative rounded-card border border-line p-6 transition hover:border-ink-300"
          >
            <h2 className="mb-1 font-semibold text-ink-900">
              <Link href={href} className="after:absolute after:inset-0">
                {titre}
              </Link>
            </h2>
            <p className="text-[15px]">{desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
