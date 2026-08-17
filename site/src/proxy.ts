import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Verrou de l'interface d'édition pour les aperçus partagés.
 *
 * En stockage local, /keystatic écrit directement dans les fichiers de contenu :
 * quiconque connaît l'URL peut modifier le site. Sans conséquence sur un poste de
 * développement, inacceptable dès que l'adresse circule (tunnel de démonstration,
 * préproduction, lien envoyé au client).
 *
 * Poser APERCU_PUBLIC=1 dans l'environnement rend /keystatic et son API
 * introuvables. Le site public reste entièrement consultable.
 *
 * Le blocage se fait ici plutôt que dans un layout : `notFound()` sur une page
 * cliente laissait passer un statut 200, ce qui n'aurait rien verrouillé.
 *
 * (Next.js 16 : le middleware s'appelle désormais « proxy ».)
 */
export function proxy(request: NextRequest) {
  if (process.env.APERCU_PUBLIC === "1") {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  // « /keystatic » sans segment doit être listé à part : le motif `:path*`
  // ne couvre pas le cas zéro-segment, et l'interface restait accessible.
  matcher: [
    "/keystatic",
    "/keystatic/:path*",
    "/api/keystatic",
    "/api/keystatic/:path*",
  ],
};
