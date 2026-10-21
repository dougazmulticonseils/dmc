import type { Metadata } from "next";
import Link from "next/link";
import { Bloc, Surtitre, LienPilule } from "@/components/Bloc";
import { getNormes } from "@/lib/content";
import MurReferences from "@/components/MurReferences";

export const metadata: Metadata = {
  title: "Références clients",
  description:
    "Plus de 100 organisations accompagnées depuis 2009 : agroalimentaire, cosmétique, industrie, centres de contact, énergie. Références et secteurs.",
};

/**
 * Références.
 *
 * Le répertoire complet des références est fourni par le cabinet, qui en
 * détient les autorisations d'usage. Les cartes sectorielles anonymisées
 * restent sous les logos : elles disent la nature des missions, ce qu'un logo
 * ne dit jamais.
 */


/** Missions anonymisées - aucun client identifiable, aucune autorisation requise. */
const MISSIONS = [
  { secteur: "Agroalimentaire", effectif: "400 salariés", norme: "ISO 22000", resultat: "Certifié" },
  { secteur: "Cosmétique", effectif: "60 salariés", norme: "ISO 22716", resultat: "Certifié" },
  { secteur: "Centre de contact", effectif: "250 postes", norme: "ISO 18295-1", resultat: "Certifié" },
  { secteur: "Industrie mécanique", effectif: "180 salariés", norme: "ISO 9001", resultat: "Renouvelé" },
  { secteur: "Chimie", effectif: "120 salariés", norme: "ISO 14001", resultat: "Certifié" },
  { secteur: "BTP", effectif: "300 salariés", norme: "ISO 45001", resultat: "Certifié" },
];

export default async function ReferencesPage() {
  const normes = await getNormes();

  return (
    <div className="bg-surface-2 pb-3 md:pb-5">
      <div className="container-page py-14 md:py-20">
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
          Références
        </p>
        <h1 className="text-h1 md:text-display mb-5 max-w-[38ch] text-balance">
          Plus de 100 organisations accompagnées
        </h1>
        <p className="prose-col text-body-lg">
          De la PME industrielle au groupe agroalimentaire, sur {normes.length}{" "}
          référentiels différents. Depuis 2009.
        </p>
      </div>

      <Bloc fond="clair">
        <Surtitre>Ils nous font confiance</Surtitre>
        <h2 className="text-h2 mb-10">Nos références</h2>
        <MurReferences />
        <p className="text-ink-300 mt-8 text-sm">
          Les logos publiés le sont avec l&apos;accord de chaque organisation.
        </p>
      </Bloc>

      <Bloc fond="clair">
        <Surtitre>Missions récentes</Surtitre>
        <h2 className="text-h2 mb-3">Ce que nous faisons, concrètement</h2>
        <p className="prose-col mb-10">
          Une partie de nos clients ne souhaite pas être citée. Ces missions sont
          présentées de façon anonymisée.
        </p>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((m) => (
            <li
              key={m.secteur + m.norme}
              className="rounded-card bg-surface-2 p-6"
            >
              <p className="mb-2 text-xs font-semibold tracking-wider text-brand-700 uppercase">
                {m.norme}
              </p>
              <h3 className="mb-1 text-lg font-semibold text-ink-900">{m.secteur}</h3>
              <p className="text-[15px] text-ink-500">
                {m.effectif} · {m.resultat}
              </p>
            </li>
          ))}
        </ul>
        {/* TODO E12-05/E12-07 : remplacer par les cas clients détaillés et les
            témoignages dès réception (Q18, Q20). */}
      </Bloc>

      <Bloc fond="teinte">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <h2 className="text-h2 mb-3">Votre organisation, la prochaine ?</h2>
            <p className="max-w-[52ch]">
              Décrivez-nous votre projet et l&apos;échéance visée.
            </p>
          </div>
          <LienPilule href="/devis">Demander un devis</LienPilule>
        </div>
      </Bloc>
    </div>
  );
}
