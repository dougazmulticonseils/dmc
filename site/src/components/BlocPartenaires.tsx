import Image from "next/image";
import { AFNOR_ENTITES, PARTENAIRES } from "@/data/references";

/**
 * Les partenaires du cabinet, sur la page « Le cabinet ».
 *
 * Distinct du mur de références : un partenaire n'est pas un client, et les
 * confondre sur une même page brouillerait les deux. Les clients ont leur
 * propre page, vers laquelle un bloc renvoie plus bas.
 *
 * ⚠️ Le groupe AFNOR compte sept entités dans le répertoire du cabinet, pour
 * un seul fichier logo - le document porte « logo du groupe » devant chacune,
 * et c'est exact : AFNOR ne décline pas sa marque par filiale. Sept vignettes
 * identiques auraient ressemblé à un bug d'affichage. Le logo paraît une fois,
 * à sa vraie échelle, et les entités sont nommées à côté.
 *
 * Fond blanc obligatoire : le fichier n'a pas de transparence, et
 * `mix-blend-multiply` n'efface son aplat que sur du blanc.
 */
export default function BlocPartenaires() {
  const afnor = PARTENAIRES[0];

  return (
    <div className="border-line bg-surface rounded-card grid items-center gap-8 border p-7 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:gap-10 sm:p-9">
      <div className="flex justify-center sm:justify-start">
        <Image
          src={afnor.logo}
          alt="AFNOR"
          width={420}
          height={180}
          className="max-h-20 w-auto max-w-full object-contain mix-blend-multiply"
        />
      </div>

      <div>
        <p className="text-ink-900 mb-1 font-semibold">
          Groupe AFNOR
          {afnor.secteur ? (
            <span className="text-ink-300 font-normal"> · {afnor.secteur}</span>
          ) : null}
        </p>
        <p className="text-ink-500 mb-4 text-[15px]">
          Sept entités du groupe figurent au répertoire du cabinet, en France
          comme sur le continent africain et dans l&apos;océan Indien.
        </p>
        <ul className="flex flex-wrap gap-2">
          {AFNOR_ENTITES.map((e) => (
            <li
              key={e}
              className="border-line bg-surface-2 text-ink-500 rounded-full border px-3 py-1.5 text-[13px]"
            >
              {e}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
