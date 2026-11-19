/**
 * Adresse publique du site, source unique.
 *
 * Elle était recopiée à la main dans huit fichiers - sitemap, robots, données
 * structurées et cinq gabarits de pages - et toutes portaient un domaine qui
 * n'a jamais existé. Le JSON-LD de chaque page déclarait donc une entité à une
 * adresse introuvable : pour un moteur, c'est un signal qui ne se raccroche à
 * rien.
 *
 * Acheté chez OVH le 16/11/2026, en remplacement de `dougazmulticonseil.tn`.
 * Celui-ci attendait un dossier auprès du registre tunisien, et le site
 * attendait avec lui. Le `.com` est enregistré, sa zone DNS est servie : il
 * n'attend plus personne.
 *
 * ⚠️ TROIS orthographes coexistent désormais pour la même entité, et aucune ne
 * se déduit des autres :
 *   - le domaine        `d-multiconseils.com`     (abrégé, pluriel)
 *   - la marque écrite  « Dougaz Multi Conseils » (en toutes lettres)
 *   - le dépôt GitHub   `dougazmulticonseils/dmc` (collé, pluriel)
 * Les recopier, jamais les reconstituer.
 */
export const SITE = "https://d-multiconseils.com";

/** Domaine nu, pour les affichages où le protocole encombre. */
export const DOMAINE = SITE.replace(/^https?:\/\//, "");
