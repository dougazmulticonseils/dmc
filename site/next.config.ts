import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /**
   * Le serveur de développement n'accepte par défaut que l'origine avec
   * laquelle il a démarré. Un navigateur qui résout « localhost » en
   * « 127.0.0.1 » se voit alors refuser les ressources en 403, et l'interface
   * d'édition reste une page blanche - symptôme déroutant, cause triviale.
   * Sans effet en production.
   */
  allowedDevOrigins: ["127.0.0.1", "localhost"],

  // Un package-lock.json traîne dans C:\Users\zenbook ; sans cette ligne Turbopack
  // remonte jusque-là pour déterminer la racine du projet.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },

  /**
   * Embarque le contenu du CMS avec les fonctions serveur.
   *
   * Next trace les fichiers nécessaires à chaque route en suivant les `import`.
   * Or `createReader(process.cwd(), …)` lit `content/` au moment de la requête,
   * par un chemin construit à l'exécution : rien à tracer, donc rien d'embarqué.
   *
   * En local le dossier est là de toute façon, et les pages pré-générées sont
   * calculées à la compilation - le défaut restait invisible. Une fois déployé,
   * les seules routes dynamiques - le catalogue et les formulaires - se
   * retrouvaient sans contenu : « 0 formation, aucune formation ne correspond »
   * sur une page qui répondait pourtant 200.
   */
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
};

export default nextConfig;
