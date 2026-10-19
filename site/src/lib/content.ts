import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";
import { cache } from "react";

/**
 * Accès en lecture au contenu géré par le CMS (/content), via le reader Keystatic.
 * Toutes les valeurs éditables par le client passent par ici - plus rien n'est codé en dur.
 */
const reader = createReader(process.cwd(), keystaticConfig);

/**
 * Mémoïsation à l'échelle du processus.
 *
 * `cache()` de React ne dédoublonne qu'à l'intérieur d'une requête. Les pages
 * pré-rendues s'en contentent, mais `/formations` est dynamique - elle dépend de
 * ses `searchParams` - et relisait donc les quinze fiches sur le disque à chaque
 * visite. C'était l'unique page au-dessus du seuil de performance, avec un TTFB
 * six fois supérieur aux autres.
 *
 * Le contenu ne bouge pas entre deux déploiements en stockage fichier : le garder
 * en mémoire est sans risque. En développement on ne mémoïse pas, sinon une
 * modification faite dans /keystatic n'apparaîtrait qu'après redémarrage.
 */
const PERSISTANT = process.env.NODE_ENV === "production";
const memo = new Map<string, Promise<unknown>>();

function memoise<T>(cle: string, calcul: () => Promise<T>): Promise<T> {
  if (!PERSISTANT) return calcul();
  if (!memo.has(cle)) memo.set(cle, calcul());
  return memo.get(cle) as Promise<T>;
}

export type Modalite = "inter" | "intra" | "sur-mesure";

export const MODALITE_LABEL: Record<Modalite, string> = {
  inter: "Inter-entreprises",
  intra: "Intra-entreprise",
  "sur-mesure": "Sur mesure",
};

export type FormationEntry = Awaited<
  ReturnType<typeof reader.collections.formations.read>
>;

export type Formation = NonNullable<FormationEntry> & { slug: string };

/** Toutes les formations, triées par `ordre` puis par titre. */
export const getFormations = cache(
  async (): Promise<Formation[]> =>
    memoise("formations", async () => {
      const entries = await reader.collections.formations.all();
      return entries
        .map((e) => ({ ...e.entry, slug: e.slug }))
        .sort(
          (a, b) =>
            (a.ordre ?? 999) - (b.ordre ?? 999) ||
            a.titreCourt.localeCompare(b.titreCourt, "fr"),
        );
    }),
);

export const getFormation = cache(
  async (slug: string): Promise<Formation | null> => {
    const entry = await reader.collections.formations.read(slug);
    return entry ? { ...entry, slug } : null;
  },
);

export const getDomaines = cache(async (): Promise<string[]> => {
  const all = await getFormations();
  return [...new Set(all.map((f) => f.domaine))].sort((a, b) =>
    a.localeCompare(b, "fr"),
  );
});

export type NormeEntry = Awaited<
  ReturnType<typeof reader.collections.normes.read>
>;
export type Norme = NonNullable<NormeEntry> & { slug: string };

/**
 * Toutes les normes publiées, triées par `ordre`.
 *
 * ⚠️ La case « Brouillon » existait dans le CMS depuis l'origine sans être
 * lue nulle part : une fiche cochée brouillon s'affichait quand même, en
 * ligne, avec son contenu de travail. Le filtre est ici, à la source, pour que
 * toute page listant des normes en hérite sans avoir à y penser.
 */
export const getNormes = cache(
  async (): Promise<Norme[]> =>
    memoise("normes", async () => {
      const entries = await reader.collections.normes.all();
      return entries
        .map((e) => ({ ...e.entry, slug: e.slug }))
        .filter((n) => !n.brouillon)
        .sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999));
    }),
);

/**
 * Une norme par son identifiant. Renvoie `null` pour un brouillon : sans quoi
 * la fiche resterait atteignable par son adresse directe, et donc indexable,
 * alors qu'elle a disparu de toutes les listes.
 */
export const getNorme = cache(async (slug: string): Promise<Norme | null> => {
  const entry = await reader.collections.normes.read(slug);
  if (!entry || entry.brouillon) return null;
  return { ...entry, slug };
});

export type Personne = Awaited<
  ReturnType<typeof reader.collections.personnes.all>
>[number]["entry"] & { slug: string };

/**
 * Équipe et partenaires publiés, triés par `ordre`.
 *
 * Même filtre que les normes : une fiche cochée « Brouillon » disparaît du
 * site. C'est ce qui permet de garder en réserve les deux fiches partenaires
 * en attendant de vrais noms, plutôt que de les supprimer et de devoir tout
 * ressaisir.
 */
export const getPersonnes = cache(async (): Promise<Personne[]> =>
  memoise("personnes", async () => {
    const entries = await reader.collections.personnes.all();
    return entries
      .map((e) => ({ ...e.entry, slug: e.slug }))
      .filter((p) => !p.brouillon)
      .sort((a, b) => (a.ordre ?? 999) - (b.ordre ?? 999));
  }),
);

/** Chiffres clés et coordonnées - singleton éditable par le client. */
export const getParametres = cache(async () => {
  return await reader.singletons.parametres.read();
});

export type Session = Awaited<
  ReturnType<typeof reader.collections.sessions.all>
>[number]["entry"] & { slug: string };

/**
 * Sessions planifiées, à venir uniquement et triées par date.
 * Une session annulée ou passée n'apparaît jamais côté site.
 */
export const getSessions = cache(async (): Promise<Session[]> => {
  // Seule la lecture disque est mémoïsée. Le filtre sur la date reste calculé à
  // chaque appel : figé, il aurait gelé « aujourd'hui » à l'instant du premier
  // rendu, et un serveur laissé en marche aurait fini par afficher des sessions
  // passées.
  const entries = await memoise("sessions", () =>
    reader.collections.sessions.all(),
  );
  const aujourdhui = new Date().toISOString().slice(0, 10);
  return entries
    .map((e) => ({ ...e.entry, slug: e.slug }))
    .filter((s) => s.statut !== "annulee" && (s.dateDebut ?? "") >= aujourdhui)
    .sort((a, b) => (a.dateDebut ?? "").localeCompare(b.dateDebut ?? ""));
});

/** Sessions ouvertes pour une formation donnée. */
export const getSessionsDeFormation = cache(async (slugFormation: string) => {
  const toutes = await getSessions();
  return toutes.filter((s) => s.formation === slugFormation);
});

/** Guides de fond, les mis en avant d'abord puis les plus récents. */
export const getRessources = cache(async () => {
  const entries = await reader.collections.ressources.all();
  return entries
    .map((e) => ({ ...e.entry, slug: e.slug }))
    .sort(
      (a, b) =>
        Number(b.aLaUne) - Number(a.aLaUne) ||
        (b.dateMaj ?? "").localeCompare(a.dateMaj ?? ""),
    );
});

export const getRessource = cache(async (slug: string) => {
  const entry = await reader.collections.ressources.read(slug);
  return entry ? { ...entry, slug } : null;
});

/** Actualités, les plus récentes d'abord. */
export const getArticles = cache(async () => {
  const entries = await reader.collections.articles.all();
  return entries
    .map((e) => ({ ...e.entry, slug: e.slug }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
});
