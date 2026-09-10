import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * ⚠️ Tant que `NEXT_PUBLIC_INDEXABLE` n'est pas défini à "1", le site est
 * interdit d'indexation. C'est volontaire pendant le développement.
 * À basculer au moment de la mise en ligne, en même temps que le retrait du
 * `robots: { index: false }` du layout racine (backlog E21-10).
 */
const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "1";

export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // L'interface d'édition et les routes techniques n'ont rien à faire dans l'index
        disallow: ["/keystatic", "/api/", "/devis", "/rendez-vous"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
