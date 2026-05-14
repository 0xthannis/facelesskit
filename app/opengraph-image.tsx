import { ImageResponse } from "next/og";

/**
 * Image OG dynamique (générée à la volée par Next.js Edge).
 * • Aspect 1200×630 standard Twitter / LinkedIn / TikTok preview
 * • Couleurs cohérentes avec le thème (noir profond + money green)
 * • IMPORTANT : Satori exige `display: flex` sur chaque div multi-enfants.
 */
export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "FacelessKit — 100 vidéos TikTok prêtes à poster";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#04060a",
          backgroundImage:
            "radial-gradient(1200px 600px at 50% -10%, rgba(0,226,90,0.35), rgba(0,0,0,0) 60%)",
          padding: 64,
          fontFamily: "system-ui",
          color: "white",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 999,
              backgroundImage:
                "linear-gradient(135deg, #0afb66 0%, #00b547 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
              color: "#04060a",
            }}
          >
            F
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>
            FacelessKit.fr
          </div>
        </div>

        {/* Titre central */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            100 vidéos TikTok prêtes à poster.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 38,
              fontWeight: 500,
              color: "rgba(255,255,255,0.6)",
              maxWidth: 1000,
              lineHeight: 1.1,
            }}
          >
            Gagne tes premiers 1000 €/mois sans montrer ta tête.
          </div>
        </div>

        {/* Footer prix + badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                backgroundImage:
                  "linear-gradient(135deg,#0afb66,#00b547)",
                color: "#04060a",
                padding: "16px 28px",
                borderRadius: 999,
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              29 € · à vie
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 22,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              Satisfait ou remboursé 14 jours
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "rgba(255,255,255,0.55)",
            }}
          >
            facelesskit.fr
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
