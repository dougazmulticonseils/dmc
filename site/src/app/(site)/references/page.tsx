import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Bloc, Surtitre, LienPilule } from "@/components/Bloc";
import { getNormes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Références clients",
  description:
    "Plus de 100 organisations accompagnées depuis 2009 : agroalimentaire, cosmétique, industrie, centres de contact, énergie. Références et secteurs.",
};

/**
 * Références.
 *
 * Le mur de logos ne couvre qu'une partie du portefeuille : les autorisations
 * de publication sont en cours (Q17). Les cartes sectorielles anonymisées prennent
 * le relais - c'est le plan B prévu au backlog (E12-03) pour que la page tienne
 * debout sans dépendre de l'arrivée des logos.
 */

const LOGOS = [
  { nom: "Poulina Group Holding", src: "/clients/poulina.webp", secteur: "Agroalimentaire", hauteur: "h-14" },
  { nom: "DRÄXLMAIER", src: "/clients/draxlmaier.webp", secteur: "Automobile", hauteur: "h-10" },
  { nom: "ADWYA", src: "/clients/adwya.png", secteur: "Pharmaceutique", hauteur: "h-12" },
  { nom: "AE Solar", src: "/clients/ae-solar.png", secteur: "Énergie", hauteur: "h-16" },
  { nom: "Barista's", src: "/clients/baristas.png", secteur: "Agroalimentaire", hauteur: "h-16" },
];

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
        <h1 className="text-h1 md:text-display mb-5 max-w-[20ch]">
          Plus de 100 organisations accompagnées
        </h1>
        <p className="prose-col text-body-lg">
          De la PME industrielle au groupe agroalimentaire, sur {normes.length}{" "}
          référentiels différents. Depuis 2009.
        </p>
      </div>

      <Bloc fond="clair">
        <Surtitre>Ils nous font confiance</Surtitre>
        <h2 className="text-h2 mb-10">Quelques clients</h2>
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {LOGOS.map((l) => (
            <li
              key={l.nom}
              className="flex flex-col items-center justify-center gap-3 rounded-card bg-surface-2 p-6 text-center"
            >
              <div className="flex h-20 items-center justify-center">
                <Image
                  src={l.src}
                  alt={l.nom}
                  width={220}
                  height={120}
                  className={`${l.hauteur} w-auto max-w-full object-contain mix-blend-multiply grayscale transition duration-500 hover:grayscale-0`}
                />
              </div>
              <span className="text-xs text-ink-300">{l.secteur}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ink-300">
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
