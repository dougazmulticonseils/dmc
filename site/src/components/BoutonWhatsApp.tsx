/**
 * Bouton WhatsApp flottant (backlog E5-18 / E14-15).
 *
 * En Tunisie, WhatsApp est le canal de premier contact B2B dominant - un
 * concurrent le place déjà dans son en-tête. Le message est pré-rempli pour
 * que la conversation démarre sur le bon sujet.
 *
 * Discret sur desktop, accessible au pouce sur mobile. Placé à gauche pour ne
 * pas recouvrir les boutons d'action en bas à droite des pages.
 */

const NUMERO = "21628701729";
const MESSAGE = encodeURIComponent(
  "Bonjour, je vous contacte depuis votre site au sujet d'un projet de certification.",
);

export default function BoutonWhatsApp() {
  return (
    <a
      href={`https://wa.me/${NUMERO}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_20px_rgba(11,34,57,0.22)] transition hover:scale-105 hover:shadow-[0_6px_26px_rgba(11,34,57,0.3)]"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.470 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35z" />
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.02h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22z" />
      </svg>
    </a>
  );
}
