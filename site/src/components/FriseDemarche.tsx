/**
 * Frise de la démarche en cinq étapes.
 *
 * Le rythme est celui d'un schéma de processus : une flèche d'amorce, une ligne
 * de temps, des jalons numérotés, et des cartouches qui alternent au-dessus et
 * au-dessous. L'alternance n'est pas décorative - elle double la largeur
 * disponible par cartouche, ce qu'une seule rangée de cinq ne permettrait pas.
 *
 * Sous `lg`, la frise bascule à la verticale : cinq colonnes de 240 px ne
 * tiennent pas sur un téléphone, et une frise horizontale qui déborde en
 * défilement se lit mal. Le contenu est identique dans les deux cas.
 */

export interface EtapeDemarche {
  etape: string;
  description: string;
}

function Jalon({ n }: { n: number }) {
  return (
    <span className="bg-brand-500 text-brand-encre flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold">
      {String(n).padStart(2, "0")}
    </span>
  );
}

function Cartouche({ e }: { e: EtapeDemarche }) {
  return (
    <div className="rounded-card bg-white p-4 shadow-[0_6px_20px_rgba(3,21,14,0.22)]">
      <h3 className="text-ink-900 mb-1.5 text-[15px] leading-snug font-semibold">
        {e.etape}
      </h3>
      <p className="text-ink-500 text-[13px] leading-relaxed">{e.description}</p>
    </div>
  );
}

export default function FriseDemarche({
  etapes,
  amorce = "Notre démarche",
}: {
  etapes: EtapeDemarche[];
  amorce?: string;
}) {
  return (
    <div className="mt-10">
      {/* ---------------------------- horizontal ---------------------------- */}
      <div className="hidden lg:block">
        <div className="flex items-center gap-5">
          {/* Flèche d'amorce : la pointe est découpée au clip-path plutôt que
              construite en bordures, pour rester nette à tout redimensionnement. */}
          <p
            className="text-ink-900 shrink-0 bg-white py-3 pr-9 pl-5 text-sm font-bold"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 24px) 0, 100% 50%, calc(100% - 24px) 100%, 0 100%)",
            }}
          >
            {amorce}
          </p>

          <div
            className="grid flex-1 items-end"
            style={{ gridTemplateColumns: `repeat(${etapes.length}, minmax(0, 1fr))` }}
          >
            {/* Rangée haute : étapes impaires (01, 03, 05). */}
            {etapes.map((e, i) => (
              <div
                key={`h-${e.etape}`}
                className="flex flex-col justify-end px-2"
                style={{ gridRow: 1, gridColumn: i + 1 }}
              >
                {i % 2 === 0 && (
                  <>
                    <Cartouche e={e} />
                    <span aria-hidden className="mx-auto h-5 w-px bg-white/35" />
                  </>
                )}
              </div>
            ))}

            {/* Ligne de temps et jalons. */}
            <div
              className="relative flex items-center"
              style={{ gridRow: 2, gridColumn: `1 / -1` }}
            >
              <span aria-hidden className="absolute inset-x-0 h-px bg-white/35" />
              <div
                className="relative grid w-full"
                style={{
                  gridTemplateColumns: `repeat(${etapes.length}, minmax(0, 1fr))`,
                }}
              >
                {etapes.map((e, i) => (
                  <span key={`j-${e.etape}`} className="flex justify-center">
                    <Jalon n={i + 1} />
                  </span>
                ))}
              </div>
            </div>

            {/* Rangée basse : étapes paires (02, 04). */}
            {etapes.map((e, i) => (
              <div
                key={`b-${e.etape}`}
                className="flex flex-col px-2"
                style={{ gridRow: 3, gridColumn: i + 1 }}
              >
                {i % 2 === 1 && (
                  <>
                    <span aria-hidden className="mx-auto h-5 w-px bg-white/35" />
                    <Cartouche e={e} />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ----------------------------- vertical ----------------------------- */}
      <ol className="space-y-4 lg:hidden">
        {etapes.map((e, i) => (
          <li key={e.etape} className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <Jalon n={i + 1} />
              {i < etapes.length - 1 && (
                <span aria-hidden className="mt-1 w-px flex-1 bg-white/35" />
              )}
            </div>
            <div className="flex-1 pb-2">
              <Cartouche e={e} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
