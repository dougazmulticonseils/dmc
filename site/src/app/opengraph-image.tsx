import { ImageResponse } from "next/og";

/**
 * Image de partage par défaut (backlog E15-08 / E17-09).
 * C'est ce qui s'affiche quand un lien du site est collé dans LinkedIn ou
 * WhatsApp - les deux canaux par lesquels ces pages circulent réellement.
 *
 * Générée en code : pas de fichier à maintenir, et elle suit la palette.
 * ImageResponse ne gère que flexbox et un sous-ensemble de CSS - pas de grid.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Dougaz Multi Conseils - conseil, formation et audit ISO en Tunisie";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(150deg, #FFFFFF 0%, #E2F6EC 55%, #00A45C 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: "#00BF63",
              display: "flex",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#0B2239",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            <span>DOUGAZ</span>
            <span>MULTI CONSEILS</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.1,
              color: "#0B2239",
              maxWidth: 900,
              display: "flex",
            }}
          >
            La seule expertise dont vous aurez besoin.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              color: "#16374F",
              display: "flex",
            }}
          >
            Conseil, formation, audit et évaluation ISO à l&apos;international
          </div>
        </div>

        <div style={{ display: "flex", gap: 40, fontSize: 22, color: "#0B2239" }}>
          <span>Depuis 2009</span>
          <span>100+ clients accompagnés</span>
          <span>Tunisie</span>
        </div>
      </div>
    ),
    size,
  );
}
