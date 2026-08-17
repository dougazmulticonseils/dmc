import type { Metadata } from "next";
import Link from "next/link";
import { Formulaire, Champ, ZoneTexte } from "@/components/Formulaire";
import { NAP } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Dougaz Multi Conseils : cabinet de conseil, formation et audit en systèmes de management à Tunis. Téléphone, email et formulaire.",
};

export default function ContactPage() {
  return (
    <div className="container-page grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_360px] lg:gap-20">
      <div>
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
          Contact
        </p>
        <h1 className="text-h1 mb-5">Nous écrire</h1>
        <p className="prose-col text-body-lg mb-12">
          Une question sur une norme, une formation ou un projet de certification ?
          Écrivez-nous, nous répondons sous 48 heures ouvrées.
        </p>

        {/* Cinq champs maximum : chaque champ supplémentaire coûte des réponses. */}
        <Formulaire type="contact" libelleEnvoi="Envoyer le message">
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Champ nom="nom" label="Nom et prénom" requis autoComplete="name" />
              <Champ nom="societe" label="Société" autoComplete="organization" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Champ
                nom="email"
                label="Email"
                type="email"
                requis
                autoComplete="email"
              />
              <Champ
                nom="telephone"
                label="Téléphone"
                type="tel"
                placeholder="+216 __ ___ ___"
                autoComplete="tel"
              />
            </div>
            <ZoneTexte nom="message" label="Votre message" requis lignes={6} />
          </div>
        </Formulaire>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-bloc bg-surface-2 p-7">
          <h2 className="text-h3 mb-5">Coordonnées</h2>
          <dl className="space-y-4 text-[15px]">
            <div>
              <dt className="font-medium text-ink-900">Téléphone</dt>
              <dd>
                <a href={NAP.telHref} className="text-brand-700 hover:underline">
                  {NAP.tel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-ink-900">Email</dt>
              <dd>
                <a
                  href={`mailto:${NAP.email}`}
                  className="break-all text-brand-700 hover:underline"
                >
                  {NAP.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-ink-900">Adresse</dt>
              <dd>{NAP.adresse}</dd>
            </div>
            <div>
              <dt className="font-medium text-ink-900">Horaires</dt>
              <dd>Du lundi au vendredi, 8h30 - 17h30</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-bloc border border-line p-7">
          <h2 className="text-h3 mb-3">Un projet de certification ?</h2>
          <p className="mb-5 text-[15px]">
            Le formulaire de devis pose les bonnes questions et nous fait gagner un
            échange.
          </p>
          <Link
            href="/devis"
            className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Demander un devis
          </Link>
        </div>
      </aside>
    </div>
  );
}
