import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

/** Corps de texte et interface. */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Titres. Serif variable 200→900 : le registre éditorial des grands cabinets
 *  (BCG titre en serif graisse 300). Aucun concurrent tunisien n'en utilise.
 *
 *  L'italique est chargé explicitement. Sans lui, le navigateur en fabrique un
 *  en penchant le romain : sur un serif à 68 px, les faux italiques se voient
 *  immédiatement - les empattements restent droits et le dessin des lettres
 *  ne change pas, alors qu'un vrai italique a une construction différente. */
const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  // Domaine acheté chez OVH le 17/08/2026. Au SINGULIER - « conseil », pas
  // « conseils ». Le dépôt GitHub et l'organisation, eux, portent le pluriel :
  // la confusion entre les deux est la première source d'erreur de ce projet.
  metadataBase: new URL("https://dougazmulticonseil.tn"),
  title: {
    // ≤ 60 caractères : au-delà, Google tronque
    default: "Dougaz Multi Conseils - conseil et audit ISO en Tunisie",
    template: "%s | DMC",
  },
  description:
    "Cabinet tunisien de conseil, formation et audit en systèmes de management depuis 2009. Plus de 100 organisations accompagnées jusqu'à la certification.",
  openGraph: {
    type: "website",
    locale: "fr_TN",
    siteName: "Dougaz Multi Conseils",
  },
  robots: { index: false, follow: false }, // ⚠️ développement local - à retirer au lancement (backlog E21-10)
};

/** Racine minimale : le chrome du site vit dans (site)/layout.tsx pour que
 *  l'interface CMS de /keystatic n'hérite ni du header ni du footer. */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${serif.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
