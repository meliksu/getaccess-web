import { ImageResponse } from "next/og";

// Node-Runtime für Cloud Run (Firebase App Hosting). Edge-Runtime würde dort
// zwar funktionieren, Node ist aber der robustere Default für Self-Hosting.
export const runtime = "nodejs";
export const alt = "GetAccess — Tinder für Geschäfts-Opportunities aus deinem Netzwerk.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 80px 70px",
          color: "white",
          fontFamily: "Inter, sans-serif",
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,224,209,0.32), transparent 70%), #05060A",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#00E0D1",
              boxShadow: "0 0 24px #00E0D1",
            }}
          />
          <span style={{ letterSpacing: "0.12em", textTransform: "uppercase", fontSize: 16 }}>
            GetAccess
          </span>
        </div>

        {/* Main heading */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              fontWeight: 600,
              maxWidth: 980,
            }}
          >
            Dein Netzwerk macht{" "}
            <span style={{ color: "#00E0D1" }}>Umsatz</span> — du siehst es nur nicht.
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 28,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 800,
              lineHeight: 1.4,
            }}
          >
            KI-Opportunity-Detection · Pre-Meeting-Briefings · Visitenkarten-Scan · iOS + Android
          </p>
        </div>

        {/* Footer chip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Tag>13 Phasen live</Tag>
            <Tag>DSGVO · EU</Tag>
            <Tag>iOS + Android</Tag>
          </div>
          <span style={{ fontSize: 18, opacity: 0.6 }}>getaccess.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 18px",
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(255,255,255,0.04)",
        fontSize: 18,
      }}
    >
      <div
        style={{
          width: 6,
          height: 6,
          borderRadius: 999,
          background: "#00E0D1",
        }}
      />
      <span>{children}</span>
    </div>
  );
}
