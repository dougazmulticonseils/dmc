import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

const handlers = makeRouteHandler({ config });

/**
 * Même verrou que l'interface : masquer la page sans fermer l'API laisserait
 * l'écriture ouverte à qui connaît les routes (voir src/app/keystatic/layout.tsx).
 */
const ferme = () => new Response("Not found", { status: 404 });
const verrouille = process.env.APERCU_PUBLIC === "1";

export const GET = verrouille ? ferme : handlers.GET;
export const POST = verrouille ? ferme : handlers.POST;
