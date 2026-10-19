import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

const handlers = makeRouteHandler({ config });

/**
 * Même verrou que l'interface : masquer la page sans fermer l'API laisserait
 * l'écriture ouverte à qui connaît les routes (voir src/app/keystatic/layout.tsx).
 */
const ferme = () =>
  new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });

const verrouille = () => process.env.APERCU_PUBLIC === "1";

/**
 * ⚠️ Les deux gestionnaires doivent être de vraies fonctions exportées.
 *
 * Ce fichier exportait auparavant `export const GET = verrouille ? ferme :
 * handlers.GET`. Next n'y reconnaissait alors aucun gestionnaire HTTP et
 * répondait 404 sur toute l'API - y compris `/api/keystatic/tree`, dont
 * l'interface a besoin pour afficher le moindre champ. L'écran d'édition
 * s'ouvrait, listait les collections, et restait désespérément vide.
 *
 * Le verrou est donc testé à l'intérieur de la fonction, pas en la choisissant.
 */
export async function GET(request: Request) {
  return verrouille() ? ferme() : handlers.GET(request);
}

export async function POST(request: Request) {
  return verrouille() ? ferme() : handlers.POST(request);
}
