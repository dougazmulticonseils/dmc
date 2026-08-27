import Link from "next/link";
import Image from "next/image";

/**
 * Bloc expert - remplace l'ancien bloc « Notre méthode », jugé trop sautable.
 *
 * C'est le différenciateur central de l'analyse concurrentielle : aucun cabinet
 * tunisien ne met en avant un auditeur nommé et accrédité. Le seul qui s'y essaie
 * publie un paragraphe justifié sans photo.
 *
 * Le portrait n'a pas encore été fourni (Q28 indique qu'il existe). En attendant,
 * un cadre neutre tient la place - remplacer `PORTRAIT` par le chemin de la photo
 * suffit à l'activer, la mise en page ne bouge pas. Backlog E7-06 / E17-01.
 */

const PORTRAIT: string | null = "/sami-dougaz.jpg";

/** Les deux accréditations : l'une porte sur la personne, l'autre sur le
 *  cabinet.
 *
 *  ⚠️ Le client avait confirmé « certifié AFAQ AFNOR » le 06/08/2026, puis
 *  s'est repris le 27/08/2026 : la mention était fausse. Les registres
 *  réellement détenus sont IRCA et ICA. Le libellé reste générique - donc
 *  vrai - tant que l'intitulé exact et les numéros d'enregistrement n'ont pas
 *  été fournis. AFAQ AFNOR figure désormais parmi les partenaires, pas parmi
 *  les accréditations. */
const ACCREDITATIONS = [
  "Auditeur et consultant certifié",
  "Centre de formation certifié, habilité à délivrer des attestations",
];

export default function BlocExpert() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-16">
      {/* Portrait */}
      <div className="relative mx-auto w-full max-w-[340px] lg:mx-0">
        <div className="relative aspect-[4/5] overflow-hidden rounded-bloc bg-white/8 ring-1 ring-white/15">
          {PORTRAIT ? (
            <Image
              src={PORTRAIT}
              alt="Sami Dougaz, fondateur de Dougaz Multi Conseils"
              fill
              sizes="(max-width: 1024px) 340px, 30vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
              <Image
                src="/brand/mark-dmc-blanc.png"
                alt=""
                aria-hidden
                width={120}
                height={120}
                className="h-14 w-auto opacity-25"
              />
              <p className="text-xs font-light tracking-wide text-white/45">
                Portrait à intégrer
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Propos */}
      <div>
        <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">
          L&apos;expert
        </p>

        <h2 className="mb-2 text-3xl leading-tight font-semibold tracking-tight text-white md:text-[2.5rem]">
          Sami Dougaz
        </h2>
        {/* brand-300 et non brand-500 : le vert du logo sur ce fond vert foncé
            ne tient que 3,8:1. */}
        <p className="mb-7 text-lg font-light text-brand-300">
          Fondateur, auditeur et formateur
        </p>

        <p className="mb-8 max-w-[52ch] text-lg leading-relaxed font-light">
          Un grand cabinet vous coûtera plus cher. Un consultant indépendant n&apos;aura
          pas les accréditations. DMC réunit les deux depuis 2009 : la reconnaissance
          d&apos;un auditeur accrédité, au tarif d&apos;un cabinet à taille humaine.
        </p>

        <ul className="mb-9 space-y-3">
          {ACCREDITATIONS.map((a) => (
            <li key={a} className="flex items-start gap-3">
              <span
                aria-hidden
                className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-700 text-[11px] font-bold text-white"
              >
                ✓
              </span>
              <span className="text-[15px] text-white/85">{a}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/devis"
          className="group inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
        >
          Parler de votre projet
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

