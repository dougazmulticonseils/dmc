import Header, { type EntreeIndex } from "@/components/Header";
import Footer from "@/components/Footer";
import DonneesStructurees from "@/components/DonneesStructurees";
import BandeauConsentement from "@/components/BandeauConsentement";
import Analytique from "@/components/Analytique";
import { Suspense } from "react";
import BoutonWhatsApp from "@/components/BoutonWhatsApp";
import { getNormes, getFormations } from "@/lib/content";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Index de recherche construit depuis le CMS : ajouter une norme ou une
  // formation la rend cherchable, sans intervention.
  const [normes, formations] = await Promise.all([getNormes(), getFormations()]);
  const index: EntreeIndex[] = [
    ...normes.map((n) => ({
      titre: `${n.code} - ${n.intitule}`,
      sousTitre: n.resume,
      href: `/normes/${n.slug}`,
      type: "Norme" as const,
    })),
    ...formations.map((f) => ({
      titre: f.titreCourt,
      sousTitre: `${f.domaine} · ${f.dureeJours} jour${f.dureeJours > 1 ? "s" : ""}`,
      href: `/formations/${f.slug}`,
      type: "Formation" as const,
    })),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Header index={index} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer />
      <BoutonWhatsApp />
      <DonneesStructurees />
      <BandeauConsentement />
      {/* Isolé sous Suspense : `useSearchParams` rendrait sinon tout le site
          dynamique et ferait perdre les 51 pages pré-générées. */}
      <Suspense fallback={null}>
        <Analytique />
      </Suspense>
    </div>
  );
}
