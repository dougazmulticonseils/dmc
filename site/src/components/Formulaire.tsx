"use client";

import { createContext, useContext, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { envoyerDemande, type EtatFormulaire } from "@/lib/actions";

/**
 * Les erreurs passent par un contexte plutôt que par une fonction de rendu :
 * une page serveur ne peut pas transmettre de fonction à un composant client.
 * Chaque champ va chercher son erreur lui-même via son `nom`.
 */
const ErreursContext = createContext<Record<string, string>>({});

function useErreur(nom: string) {
  return useContext(ErreursContext)[nom];
}

/**
 * Briques de formulaire communes.
 *
 * Règles appliquées (doc 08 §3.4, et anti-patterns relevés chez Inter-GTS) :
 * - libellé toujours visible au-dessus du champ, jamais un simple placeholder ;
 * - un seul champ de nom, pas cinq ;
 * - exemples localisés (téléphone en +216) ;
 * - message libre non plafonné ;
 * - erreurs en texte à côté du champ, jamais signalées par la couleur seule.
 */

const BASE =
  "w-full rounded-card border border-line bg-surface-2 px-4 py-3 text-ink-900 outline-none transition focus:border-brand-700 focus:bg-white";

export function Champ({
  nom,
  label,
  type = "text",
  requis = false,
  aide,
  placeholder,
  autoComplete,
}: {
  nom: string;
  label: string;
  type?: string;
  requis?: boolean;
  aide?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const erreur = useErreur(nom);
  return (
    <div>
      <label htmlFor={nom} className="mb-1.5 block font-medium text-ink-900">
        {label}
        {requis && <span className="ml-1 text-brand-700">*</span>}
      </label>
      {aide && <p className="mb-2 text-sm text-ink-300">{aide}</p>}
      <input
        id={nom}
        name={nom}
        type={type}
        required={requis}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={erreur ? true : undefined}
        aria-describedby={erreur ? `${nom}-erreur` : undefined}
        className={`${BASE} ${erreur ? "border-error" : ""}`}
      />
      {erreur && (
        <p id={`${nom}-erreur`} className="mt-1.5 text-sm text-error">
          {erreur}
        </p>
      )}
    </div>
  );
}

export function ZoneTexte({
  nom,
  label,
  requis = false,
  aide,
  lignes = 5,
}: {
  nom: string;
  label: string;
  requis?: boolean;
  aide?: string;
  lignes?: number;
}) {
  const erreur = useErreur(nom);
  return (
    <div>
      <label htmlFor={nom} className="mb-1.5 block font-medium text-ink-900">
        {label}
        {requis && <span className="ml-1 text-brand-700">*</span>}
      </label>
      {aide && <p className="mb-2 text-sm text-ink-300">{aide}</p>}
      {/* Aucune limite de caractères : le prospect doit pouvoir décrire son besoin. */}
      <textarea
        id={nom}
        name={nom}
        rows={lignes}
        required={requis}
        aria-invalid={erreur ? true : undefined}
        className={`${BASE} resize-y leading-relaxed ${erreur ? "border-error" : ""}`}
      />
      {erreur && <p className="mt-1.5 text-sm text-error">{erreur}</p>}
    </div>
  );
}

export function Selection({
  nom,
  label,
  options,
  requis = false,
  defaut = "",
}: {
  nom: string;
  label: string;
  options: string[];
  requis?: boolean;
  defaut?: string;
}) {
  return (
    <div>
      <label htmlFor={nom} className="mb-1.5 block font-medium text-ink-900">
        {label}
        {requis && <span className="ml-1 text-brand-700">*</span>}
      </label>
      <select
        id={nom}
        name={nom}
        required={requis}
        defaultValue={defaut}
        className={BASE}
      >
        <option value="">Sélectionner…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function CasesMultiples({
  nom,
  label,
  options,
  aide,
  coches = [],
}: {
  nom: string;
  label: string;
  options: string[];
  aide?: string;
  /** Options pré-cochées - utilisé quand la page appelante connaît le contexte. */
  coches?: string[];
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-medium text-ink-900">{label}</legend>
      {aide && <p className="mb-3 text-sm text-ink-300">{aide}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-2 text-sm transition has-[:checked]:border-brand-700 has-[:checked]:bg-brand-50 has-[:checked]:font-medium has-[:checked]:text-ink-900"
          >
            <input
              type="checkbox"
              name={nom}
              value={o}
              defaultChecked={coches.includes(o)}
              className="h-4 w-4 accent-brand-700"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function GroupeChamps({
  titre,
  numero,
  children,
}: {
  titre: string;
  numero: number;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <legend className="mb-6 flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-700 text-sm font-bold text-white">
          {numero}
        </span>
        <span className="text-h3">{titre}</span>
      </legend>
      <div className="space-y-5">{children}</div>
    </fieldset>
  );
}

function BoutonEnvoi({ libelle }: { libelle: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-7 py-3.5 font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Envoi en cours…" : libelle}
    </button>
  );
}

/** Enveloppe de formulaire : gère l'état, les erreurs et l'écran de confirmation. */
export function Formulaire({
  type,
  libelleEnvoi,
  children,
}: {
  type: "contact" | "devis" | "rendez-vous" | "formation";
  libelleEnvoi: string;
  children: React.ReactNode;
}) {
  const [etat, action] = useActionState<EtatFormulaire, FormData>(
    envoyerDemande,
    { ok: false },
  );

  if (etat.ok && etat.message) {
    return (
      <div
        role="status"
        className="rounded-bloc border border-line border-l-4 border-l-brand-700 bg-brand-50 p-8"
      >
        <h2 className="text-h3 mb-3">Demande bien reçue</h2>
        <p className="prose-col">{etat.message}</p>
        <p className="mt-4 text-[15px] text-ink-500">
          Besoin d&apos;une réponse plus rapide ?{" "}
          <a href="tel:+21628701729" className="font-medium text-brand-700 underline">
            +216 28 701 729
          </a>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-8" noValidate>
      <input type="hidden" name="type" value={type} />
      {/* Pot de miel - masqué aux humains, rempli par les robots */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label htmlFor="site">Ne pas remplir</label>
        <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <ErreursContext.Provider value={etat.erreurs ?? {}}>
        {children}
      </ErreursContext.Provider>

      <div className="border-t border-line pt-8">
        <label className="mb-6 flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consentement"
            value="oui"
            className="mt-1 h-4 w-4 shrink-0 accent-brand-700"
          />
          <span className="text-[15px] text-ink-500">
            J&apos;accepte que mes données soient utilisées pour traiter ma demande.
            Elles ne sont ni cédées ni revendues.{" "}
            <a href="/confidentialite" className="text-brand-700 underline">
              Politique de confidentialité
            </a>
          </span>
        </label>
        {etat.erreurs?.consentement && (
          <p className="mb-4 text-sm text-error">{etat.erreurs.consentement}</p>
        )}

        {etat.message && !etat.ok && (
          <p role="alert" className="mb-4 text-sm font-medium text-error">
            {etat.message}
          </p>
        )}

        <BoutonEnvoi libelle={libelleEnvoi} />
      </div>
    </form>
  );
}
