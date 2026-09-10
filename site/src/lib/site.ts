/**
 * Adresse publique du site, source unique.
 *
 * Elle était recopiée à la main dans huit fichiers - sitemap, robots, données
 * structurées et cinq gabarits de pages - et toutes portaient encore
 * `dougaz-conseils.tn`, un domaine qui n'a jamais existé. Le JSON-LD de chaque
 * page déclarait donc une entité à une adresse introuvable : pour un moteur,
 * c'est un signal d'entité qui ne se raccroche à rien.
 *
 * ⚠️ Au SINGULIER - « conseil », pas « conseils ». Le dépôt GitHub et
 * l'organisation portent le pluriel : la confusion entre les deux est la
 * première source d'erreur de ce projet.
 *
 * Le domaine n'est pas encore délégué (dossier ATI en attente). Cette valeur
 * est celle qui fera foi le jour de la mise en ligne ; d'ici là, elle rend au
 * moins le site cohérent avec lui-même.
 */
export const SITE = "https://dougazmulticonseil.tn";

/** Domaine nu, pour les affichages où le protocole encombre. */
export const DOMAINE = SITE.replace(/^https?:\/\//, "");
