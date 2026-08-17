/**
 * Mesure d'audience Google Analytics 4.
 *
 * Deux règles tenues par ce module :
 *
 * 1. Rien ne part sans consentement explicite. Le script n'est même pas
 *    téléchargé tant que le visiteur n'a pas accepté - pas de « consent mode »
 *    qui enverrait des signaux anonymisés avant l'accord, dont la légalité est
 *    contestée en Europe. Vos prospects exportent vers l'UE : autant être net.
 *
 * 2. L'identifiant vient de l'environnement. Sans `NEXT_PUBLIC_GA_ID`, aucune
 *    ligne n'est chargée - le site tourne à l'identique en développement et sur
 *    les liens d'aperçu, sans polluer les statistiques.
 *
 * L'identifiant de mesure n'est pas un secret : il apparaît en clair dans le
 * code source de chaque page. C'est pour ça qu'il est en NEXT_PUBLIC_.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CLE_CONSENTEMENT = "dmc-consentement";
const ID = process.env.NEXT_PUBLIC_GA_ID;

export function consentementDonne() {
  try {
    return localStorage.getItem(CLE_CONSENTEMENT) === "accepte";
  } catch {
    return false;
  }
}

/** Injecte gtag.js. Idempotent : appelable à chaque navigation sans risque. */
export function chargerAnalytique() {
  if (!ID || typeof window === "undefined" || window.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());

  // `send_page_view: false` est essentiel ici. Le site est une application :
  // passer de /normes à /formations ne recharge pas la page. Laissé à lui-même,
  // gtag compte la page d'entrée puis, via la mesure améliorée, recompte parfois
  // cette même page au premier changement d'historique. On envoie donc chaque
  // vue nous-mêmes, une fois et une seule.
  window.gtag("config", ID, { send_page_view: false });
}

export function envoyerPageVue(chemin: string) {
  if (!ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: chemin,
    page_location: window.location.href,
    page_title: document.title,
  });
}
