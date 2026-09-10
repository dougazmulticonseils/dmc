import type { MetadataRoute } from "next";
import { getNormes, getFormations } from "@/lib/content";
import { services } from "@/data/services";

// La valeur vit dans src/lib/site.ts : elle était recopiée dans huit fichiers,
// et toutes les copies portaient encore un domaine qui n'existe pas.
import { SITE } from "@/lib/site";

/**
 * Sitemap généré depuis le CMS : ajouter une norme ou une formation l'ajoute
 * automatiquement, sans intervention (backlog E15-06).
 *
 * Les pages de conversion (/devis, /rendez-vous) et les pages légales en sont
 * exclues : elles n'ont pas vocation à être des portes d'entrée depuis Google.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [normes, formations] = await Promise.all([getNormes(), getFormations()]);
  const maintenant = new Date();

  const fixes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, priority: 1, changeFrequency: "monthly" },
    { url: `${SITE}/a-propos`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${SITE}/a-propos/sami-dougaz`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${SITE}/services`, priority: 0.8, changeFrequency: "yearly" },
    { url: `${SITE}/normes`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${SITE}/formations`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${SITE}/references`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${SITE}/contact`, priority: 0.6, changeFrequency: "yearly" },
  ];

  return [
    ...fixes,
    ...services.map((s) => ({
      url: `${SITE}/services/${s.slug}`,
      priority: 0.8,
      changeFrequency: "yearly" as const,
    })),
    // Les normes portent l'acquisition : priorité haute
    ...normes.map((n) => ({
      url: `${SITE}/normes/${n.slug}`,
      priority: n.phare ? 0.9 : 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...formations.map((f) => ({
      url: `${SITE}/formations/${f.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
  ].map((e) => ({ lastModified: maintenant, ...e }));
}
