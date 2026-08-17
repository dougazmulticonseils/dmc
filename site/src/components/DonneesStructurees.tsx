import { NAP } from "@/components/Footer";

/**
 * JSON-LD Organization + LocalBusiness, injecté sur toutes les pages du site
 * (backlog E15-09).
 *
 * ⚠️ Le NAP - nom, adresse, téléphone - doit être strictement identique ici,
 * dans le footer, sur la fiche Google Business, sur LinkedIn et dans les
 * annuaires. Une incohérence divise le signal d'entité (doc 07 §2.5).
 * Les annuaires existants portent aujourd'hui deux adresses différentes :
 * à trancher avec le client avant la mise en ligne (backlog E19-01).
 */
export default function DonneesStructurees() {
  const donnees = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": "https://dougaz-conseils.tn/#organisation",
    name: "Dougaz Multi Conseils",
    alternateName: "DMC",
    description:
      "Cabinet tunisien de conseil, formation et audit en systèmes de management. Accompagnement à la certification ISO depuis 2009.",
    url: "https://dougaz-conseils.tn",
    telephone: NAP.tel,
    email: NAP.email,
    foundingDate: "2009",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tunis",
      addressCountry: "TN",
    },
    areaServed: { "@type": "Country", name: "Tunisie" },
    knowsLanguage: ["fr"],
    founder: {
      "@type": "Person",
      name: "Sami Dougaz",
      jobTitle: "Fondateur, auditeur et formateur",
      url: "https://dougaz-conseils.tn/a-propos/sami-dougaz",
    },
    sameAs: ["https://www.linkedin.com/company/dougaz-multi-conseils/"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:30",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }}
    />
  );
}
