import Hero from "@/components/Hero";
import BandeauPreuve from "@/components/BandeauPreuve";
import { LienPilule } from "@/components/Bloc";
import Tranche, { EnteteTranche } from "@/components/Tranche";
import { MosaiqueNormes } from "@/components/CartesAccueil";
import CarrouselFormations from "@/components/CarrouselFormations";
import BlocVideo from "@/components/BlocVideo";
import { getFormations, getNormes, getParametres } from "@/lib/content";

/**
 * Photos associées aux fiches. Les normes et formations sans photo retombent
 * sur un dégradé - aucune carte n'est cassée par une absence.
 *
 * Toutes sont désormais sous licence Pexels. Quatre photographies de séances
 * réelles du cabinet occupaient ces emplacements jusqu'au 19/10/2026 : elles
 * portaient le filigrane d'un client (« Tunisie Transformateurs ») et ont été
 * retirées du dépôt faute d'accord écrit. Ce sont de meilleures images que
 * celles-ci - si le client fournit les versions propres, elles reprennent
 * leur place.
 */
const PHOTOS_NORMES: Record<string, string> = {
  "iso-37001": "/photos/normes/iso-37001.jpg",
  rse: "/photos/normes/rse.jpg",
  "iso-22716": "/photos/normes/iso-22716.jpg",
  "iso-18295": "/photos/normes/iso-18295.jpg",
};

/**
 * ⚠️ Toute formation pouvant figurer au carrousel doit avoir une entrée ici.
 * Sans image, la diapositive se réduisait à un aplat noir - défaut visible sur
 * l'accueil, invisible en recette : la page répondait, la carte existait, elle
 * était simplement vide. À terme, ce champ a sa place dans le CMS, pour que le
 * client ne dépende pas de nous en choisissant une formation à mettre en avant.
 */
const PHOTOS_FORMATIONS: Record<string, string> = {
  // Chaque formation reprend la photographie de la norme qu'elle enseigne :
  // la cohérence entre le catalogue et les fiches se voit, et aucune image
  // supplémentaire n'est à acquérir.
  "iso-37001-anti-corruption": "/photos/normes/iso-37001.jpg",
  "iso-26000-rse": "/photos/normes/rse.jpg",
  "iso-22716-bpf-cosmetiques": "/photos/normes/iso-22716.jpg",
  "iso-18295-relation-client": "/photos/normes/iso-18295.jpg",
  // Outils qualité et audit interne ne portent pas sur un référentiel unique :
  // on retombe sur l'ISO 9001 et sur l'illustration du service d'audit.
  "mrpg-resolution-de-problemes": "/photos/normes/iso-9001.jpg",
  "auditeur-interne-iso-19011": "/photos/services/audit.jpg",
  // Photographies sous licence Pexels, déjà utilisées sur les fiches normes.
  "iso-9001-mise-en-oeuvre": "/photos/normes/iso-9001.jpg",
  "iso-14001-mise-en-oeuvre": "/photos/normes/iso-14001.jpg",
  "iso-45001-mise-en-oeuvre": "/photos/normes/iso-45001.jpg",
  "iso-22000-mise-en-oeuvre": "/photos/normes/iso-22000.jpg",
  "iso-50001-mise-en-oeuvre": "/photos/normes/iso-50001.jpg",
  "auditeur-interne-par-norme": "/photos/services/audit.jpg",
  "auditeur-interne-qse": "/photos/normes/iso-45001.jpg",
  "nouveautes-iso-9001-2026": "/photos/normes/iso-9001.jpg",
  "nouveautes-iso-14001-2026": "/photos/normes/iso-14001.jpg",
};

/**
 * Accueil.
 * Rythme de blocs encastrés repris de BCG : chaque section est une unité arrondie
 * posée sur le fond de page, avec surtitre, titre, contenu et une action.
 * Les blocs missions récentes et témoignages du PRD §5.1 attendent les contenus
 * client (backlog E6).
 */
export default async function Home() {
  const [formations, normes, params] = await Promise.all([
    getFormations(),
    getNormes(),
    getParametres(),
  ]);
  // La sélection du carrousel est pilotée depuis le CMS, dans l'ordre choisi.
  // À défaut, on retombe sur les expertises rares puis sur les premières du
  // catalogue : jamais un carrousel vide.
  const choisies = (params?.carrousel ?? [])
    .map((slug) => formations.find((f) => f.slug === slug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const aLaUne = (
    choisies.length > 0
      ? choisies
      : [
          ...formations.filter((f) => f.niveau === "rare"),
          ...formations.filter((f) => f.niveau !== "rare"),
        ]
  ).slice(0, 5);
  const normesPhares = normes.filter((n) => n.phare);

  // Les compteurs vides ne s'affichent pas du tout, plutôt qu'un « 00 » (doc 08 §1.5).
  // Normes et formations sont comptées automatiquement depuis le CMS.
  // Calculé et non écrit en dur : « 17 ans » deviendrait faux l'an prochain.
  const annee = Number(params?.anneeCreation);
  const anciennete = Number.isFinite(annee)
    ? `+${new Date().getFullYear() - annee}`
    : null;

  // Le premier de la liste est affiché en dominant dans le hero.
  const chiffres = [
    [params?.nbClients, "clients accompagnés"],
    [anciennete, "ans d'expérience"],
    [String(normes.length), "normes et référentiels"],
    [String(formations.length), "formations"],
    [params?.nbCertifications, "certifications obtenues"],
    [params?.nbPersonnesFormees, "personnes formées"],
  ].filter(([n]) => Boolean(n)) as [string, string][];

  return (
    // Enchaînement de tranches pleine largeur : le fond change, donc le sujet
    // change. Remplace le rythme de blocs encastrés, où chaque section se
    // lisait comme un objet posé plutôt que comme un chapitre.
    <div>
      <Hero chiffres={chiffres} />

      <BandeauPreuve />

      {/* Expertises rares */}
      {normesPhares.length > 0 && (
        <Tranche fond="clair">
          <EnteteTranche surtitre="Ce qui nous distingue" titre="Nos expertises rares">
            Cosmétiques, relation client, anti-corruption : des référentiels sur
            lesquels très peu de cabinets tunisiens interviennent.
          </EnteteTranche>

          <MosaiqueNormes
            cartes={normesPhares.slice(0, 3).map((n) => ({
              surtitre: n.code,
              titre: n.intitule,
              resume: n.resume,
              href: `/normes/${n.slug}`,
              action: "Découvrir",
              image: PHOTOS_NORMES[n.slug],
            }))}
          />

          <div className="mt-12 text-center">
            <LienPilule href="/normes">Les {normes.length} référentiels</LienPilule>
          </div>
        </Tranche>
      )}

      {/* La vidéo occupe la place de l'ancien bloc expert. Les accréditations
          qu'il portait sont reprises sur la fiche de M. Dougaz, page cabinet.
          Fond vert : les deux bandes vertes de la page - celle-ci et l'action
          finale - ne se touchent pas, la bande grise des formations les sépare.
          L'encre reste au pied de page, qui tranche ainsi avec le vert de
          l'action juste au-dessus. */}
      {params?.videoAffichee && (
        <Tranche fond="vert">
          {/* Deux colonnes plutôt qu'un titre centré au-dessus d'une vidéo
              pleine largeur. Le lecteur perd environ 40 % de sa largeur, donc
              45 % de sa hauteur : la section cesse d'occuper un écran entier
              pour une invitation d'une minute. Le texte reprend à sa gauche la
              place laissée libre - rien n'est perdu, tout est resserré. */}
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <div>
              <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">
                Le cabinet
              </p>
              <h2 className="text-h2 mb-4 max-w-[18ch] text-white">
                {params.videoTitre || "Découvrir le cabinet en une minute"}
              </h2>
              <p className="text-body-lg max-w-[38ch] text-white/80">
                Dix-sept ans d&apos;accompagnement à la certification, résumés par
                celui qui les a menés.
              </p>
            </div>

            <BlocVideo
              titre={params.videoTitre || "Découvrir le cabinet en une minute"}
            />
          </div>
        </Tranche>
      )}

      {/* Formations */}
      {aLaUne.length > 0 && (
        <Tranche fond="teinte">
          <EnteteTranche surtitre="Formation" titre="Se former avant de se certifier">
            {formations.length} formations animées par des consultants-formateurs
            certifiés, du premier contact avec la norme jusqu&apos;à
            l&apos;audit interne.
          </EnteteTranche>

          {/* Carrousel plutôt que trois cartes côte à côte : à trois, on montre
              trois formations sur quinze et le visiteur croit avoir tout vu.
              Les médaillons de niveau restent au catalogue - ici c'est la
              photographie de séance qui porte, pas le classement. */}
          <CarrouselFormations
            formations={aLaUne.map((f) => ({
              slug: f.slug,
              titre: f.titreCourt,
              domaine: f.domaine,
              duree: `${f.dureeJours} jour${f.dureeJours > 1 ? "s" : ""} · ${f.dureeHeures} h`,
              resume: f.resume,
              image: PHOTOS_FORMATIONS[f.slug],
            }))}
          />

          <div className="mt-12 text-center">
            <LienPilule href="/formations">Le catalogue</LienPilule>
          </div>
        </Tranche>
      )}

      {/* Action finale sur le vert de marque : c'est la couleur qui agit, et
          elle tranche avec l'encre du pied de page juste en dessous. */}
      <Tranche fond="vert">
        <div className="mx-auto max-w-[46rem] text-center">
          <h2 className="text-h2 mb-4 text-white">Un projet de certification ?</h2>
          <p className="text-body-lg mb-9 text-white/80">
            Décrivez-nous votre situation et l&apos;échéance visée. Nous revenons vers
            vous sous 48 heures ouvrées.
          </p>
          <LienPilule href="/devis" clair>
            Demander un devis
          </LienPilule>
        </div>
      </Tranche>
    </div>
  );
}
