import type { Metadata } from "next";
import Link from "next/link";
import { Bloc, Surtitre, LienPilule } from "@/components/Bloc";
import FriseDemarche from "@/components/FriseDemarche";
import FichesPersonnes from "@/components/FichesPersonnes";
import BlocPartenaires from "@/components/BlocPartenaires";
import BlocVideo from "@/components/BlocVideo";
import { getNormes, getFormations, getParametres, getPersonnes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Le cabinet",
  description:
    "Dougaz Multi Conseils, cabinet tunisien de conseil, formation et audit en systèmes de management depuis 2009. Plus de 100 organisations accompagnées.",
};

export default async function AProposPage() {
  const [normes, formations, params, personnes] = await Promise.all([
    getNormes(),
    getFormations(),
    getParametres(),
    getPersonnes(),
  ]);
  const equipe = personnes.filter((p) => p.groupe === "equipe");
  const partenaires = personnes.filter((p) => p.groupe === "partenaire");
  const methode = normes[0]?.demarche ?? [];
  const annee = Number(params?.anneeCreation);
  const anciennete = Number.isFinite(annee)
    ? new Date().getFullYear() - annee
    : null;

  return (
    <div className="bg-surface-2 pb-3 md:pb-5">
      <div className="container-page py-14 md:py-20">
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
          Le cabinet
        </p>
        <h1 className="text-h1 md:text-display mb-6 max-w-[38ch] text-balance">
          Un cabinet à taille humaine, une expertise accréditée
        </h1>
        <p className="prose-col text-body-lg">
          Dougaz Multi Conseils accompagne depuis {params?.anneeCreation ?? "2009"} les
          organisations tunisiennes dans la mise en place, l&apos;audit et la
          certification de leurs systèmes de management.
        </p>

        <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-10 md:grid-cols-4">
          {[
            [params?.nbClients, "clients accompagnés"],
            [anciennete ? `+${anciennete}` : null, "ans d'expérience"],
            [String(normes.length), "normes et référentiels"],
            [String(formations.length), "formations"],
          ]
            .filter(([n]) => Boolean(n))
            .map(([n, label]) => (
              <div key={label as string}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block text-3xl font-bold text-ink-900 md:text-4xl">
                    {n}
                  </span>
                  <span className="mt-1 block text-sm font-light text-ink-500">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
        </dl>
      </div>

      {equipe.length > 0 && (
        <Bloc fond="clair">
          <Surtitre>Notre équipe</Surtitre>
          <h2 className="text-h2 mb-10 max-w-[24ch]">
            Les personnes qui interviennent chez vous
          </h2>
          <FichesPersonnes personnes={equipe} />
        </Bloc>
      )}

      {/* Partenaires - pas de clients ici. Un partenaire et un client ne sont
          pas la même relation ; les mêler sur une page brouille les deux. Les
          clients ont leur propre page, vers laquelle un bloc renvoie plus bas. */}
      <Bloc fond="teinte">
        <Surtitre>Nos partenaires</Surtitre>
        <h2 className="text-h2 mb-3 max-w-[26ch]">
          Des organismes avec lesquels nous travaillons
        </h2>
        <p className="prose-col mb-10">
          Certaines missions appellent une compétence pointue que nous ne portons
          pas en interne, ou l&apos;appui d&apos;un organisme de certification.
          Nous nous appuyons alors sur des partenaires dont nous connaissons le
          travail, choisis pour ce qu&apos;ils ajoutent à la nôtre.
        </p>
        <BlocPartenaires />

        {partenaires.length > 0 && (
          <div className="mt-10">
            <FichesPersonnes personnes={partenaires} />
          </div>
        )}
      </Bloc>

      <Bloc fond="clair">
        <Surtitre>Ce que nous faisons</Surtitre>
        <h2 className="text-h2 mb-3">Quatre métiers, un même objet</h2>
        <p className="prose-col mb-10">
          Faire en sorte qu&apos;un système de management existe réellement dans
          l&apos;organisation, et pas seulement dans un classeur présenté le jour de
          l&apos;audit.
        </p>
        <ul className="grid gap-5 sm:grid-cols-2">
          {[
            [
              "Conseil et accompagnement",
              "Du diagnostic initial à l'obtention du certificat.",
              "/services/conseil-accompagnement",
            ],
            [
              "Audit et évaluation",
              "Audits à blanc, audits internes externalisés, audits fournisseurs.",
              "/services/audit",
            ],
            [
              "Formation",
              `${formations.length} formations, du premier contact avec la norme à l'audit interne.`,
              "/services/formation",
            ],
            [
              "Veille normative",
              "Anticiper les révisions et préparer les transitions de version.",
              "/services/veille-normative",
            ],
          ].map(([titre, desc, href]) => (
            <li
              key={href}
              className="group relative rounded-card bg-surface-2 p-7 transition hover:bg-brand-50"
            >
              <h3 className="text-h3 mb-2">
                <Link href={href} className="after:absolute after:inset-0">
                  {titre}
                </Link>
              </h3>
              <p className="text-[15px]">{desc}</p>
            </li>
          ))}
        </ul>
      </Bloc>

      {/* Aplat foncé : les cartouches blancs d'un schéma de processus ont besoin
          d'un fond pour se détacher. Sur blanc, la frise perdait sa ligne de
          temps et ne se lisait plus comme un enchaînement. */}
      {methode.length > 0 && (
        <Bloc fond="vert">
          <Surtitre sombre>Notre méthode</Surtitre>
          <h2 className="text-h2 mb-3 text-white">
            La même démarche, quel que soit le référentiel
          </h2>
          <p className="prose-col mb-2">
            C&apos;est l&apos;expérience de plus de cent accompagnements qui la
            structure. Le diagnostic initial permet de donner une échéance ferme dès
            les premières semaines.
          </p>
          <FriseDemarche
            etapes={methode.map((e) => ({
              etape: e.etape,
              description: e.description,
            }))}
          />
        </Bloc>
      )}

      {/* La vidéo remplace l'ancien bloc expert. Les deux accréditations qu'il
          portait ne sont pas perdues : elles figurent sur la fiche de M. Dougaz
          ci-dessous, où elles restent lisibles sans avoir à lancer la vidéo. */}
      {params?.videoAffichee && (
        <Bloc fond="clair">
          <Surtitre>Le cabinet</Surtitre>
          <h2 className="text-h2 mb-8 max-w-[24ch]">
            {params.videoTitre || "Découvrir le cabinet en une minute"}
          </h2>
          <BlocVideo
            titre={params.videoTitre || "Découvrir le cabinet en une minute"}
          />
        </Bloc>
      )}


      {/* Le mur complet vit sur /references, mieux mis en valeur qu'ici.
          Ce bloc n'en montre rien : il ouvre la porte, et c'est tout. */}
      <Bloc fond="teinte">
        <Surtitre>Références</Surtitre>
        <h2 className="text-h2 mb-3 max-w-[28ch]">
          Découvrez ceux qui nous ont fait confiance
        </h2>
        <p className="prose-col mb-8">
          Industrie, banque, santé, transport, coopération internationale,
          secteur public. La diversité des secteurs accompagnés dit mieux que
          tout ce qu&apos;une démarche de certification a d&apos;universel - et
          ce qu&apos;elle a de spécifique à chaque métier.
        </p>
        <Link
          href="/references"
          className="bg-brand-700 hover:bg-brand-800 rounded-btn inline-flex items-center gap-2 px-6 py-3 text-[15px] font-semibold text-white transition"
        >
          Voir nos références
        </Link>
      </Bloc>

      <Bloc fond="teinte">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <h2 className="text-h2 mb-3">Travaillons ensemble</h2>
            <p className="max-w-[52ch]">
              Décrivez-nous votre situation et l&apos;échéance visée.
            </p>
          </div>
          <LienPilule href="/devis">Demander un devis</LienPilule>
        </div>
      </Bloc>
    </div>
  );
}
