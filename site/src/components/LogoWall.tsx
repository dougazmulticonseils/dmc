/**
 * Mur de logos clients - backlog E5-11 / E12-03.
 *
 * Le client n'a pas encore fourni les logos ni les autorisations (Q17 : « tous détails plus tard »).
 * Ce composant fonctionne donc dès maintenant avec des emplacements neutres, et bascule
 * automatiquement sur les vrais logos dès que `clients` est renseigné.
 *
 * ⚠️ Aucun logo réel ne doit être ajouté sans autorisation écrite du client concerné (backlog E19-08).
 */

export interface ClientLogo {
  nom: string;
  /** Chemin dans /public/clients/ - ex. "/clients/acme.svg" */
  logo?: string;
  secteur: string;
  norme?: string;
}

/**
 * Emplacements de démonstration. Secteurs réalistes du portefeuille DMC,
 * noms volontairement génériques : ce ne sont pas de vrais clients.
 */
export const PLACEHOLDER_CLIENTS: ClientLogo[] = [
  { nom: "Agroalimentaire", secteur: "Agroalimentaire", norme: "ISO 22000" },
  { nom: "Cosmétique", secteur: "Cosmétique", norme: "ISO 22716" },
  { nom: "Dispositifs médicaux", secteur: "Santé", norme: "ISO 13485" },
  { nom: "Industrie mécanique", secteur: "Industrie", norme: "ISO 9001" },
  { nom: "Centre de contact", secteur: "Services", norme: "ISO 18295" },
  { nom: "Énergie", secteur: "Énergie", norme: "ISO 50001" },
  { nom: "Chimie", secteur: "Industrie", norme: "ISO 14001" },
  { nom: "Textile", secteur: "Textile", norme: "ISO 45001" },
  { nom: "Logistique", secteur: "Transport", norme: "ISO 9001" },
  { nom: "Organisme de formation", secteur: "Éducation", norme: "ISO 21001" },
  { nom: "Bâtiment", secteur: "BTP", norme: "ISO 45001" },
  { nom: "Pharmaceutique", secteur: "Santé", norme: "ISO 9001" },
];

export default function LogoWall({
  clients = PLACEHOLDER_CLIENTS,
  titre = "Ils nous font confiance",
}: {
  clients?: ClientLogo[];
  titre?: string;
}) {
  const enAttente = clients.every((c) => !c.logo);

  return (
    <section className="border-y border-line bg-surface-2 py-16 md:py-24">
      <div className="container-page">
        <h2 className="text-h3 md:text-h2 mb-2">{titre}</h2>
        <p className="prose-col mb-10 text-ink-500">
          Plus de 100 organisations accompagnées depuis 2009.
        </p>

        {enAttente && (
          <p className="mb-8 rounded-card border border-line border-l-4 border-l-warning bg-surface px-4 py-3 text-sm text-ink-500">
            <strong className="text-ink-900">Emplacements de démonstration.</strong>{" "}
            Les logos clients réels seront intégrés dès réception des fichiers et des
            autorisations écrites.
          </p>
        )}

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((c) => (
            <li
              key={c.nom + c.secteur}
              className="flex aspect-[3/2] flex-col items-center justify-center gap-1 rounded-card border border-line bg-surface p-4 text-center"
            >
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.logo}
                  alt={c.nom}
                  className="max-h-12 w-auto max-w-full opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              ) : (
                <>
                  <span
                    aria-hidden
                    className="mb-1 h-8 w-8 rounded-full border-2 border-dashed border-ink-300"
                  />
                  <span className="text-xs font-semibold text-ink-500">{c.secteur}</span>
                  {c.norme && (
                    <span className="text-[11px] text-ink-300">{c.norme}</span>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
