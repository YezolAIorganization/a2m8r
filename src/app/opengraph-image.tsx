import { ImageResponse } from "next/og";

export const alt = "a2m8r — Automation & Custom Software Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#06090e",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(19, 216, 248, 0.22), transparent 50%), radial-gradient(circle at 15% 85%, rgba(19, 216, 248, 0.14), transparent 45%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#f4f7fb",
          border: "1px solid rgba(19, 216, 248, 0.25)",
        }}
      >
        {/* Top Row: Brand Mark + Status Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="56" height="44" viewBox="0 0 64 48" fill="none">
              <path
                d="M7 40 L21 10 L32 34"
                stroke="#f4f7fb"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 29 H27"
                stroke="#f4f7fb"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M33 17 C33 10.5, 48 10.5, 48 18.5 C48 25.5, 33 30.5, 33 38.5 H52"
                stroke="#13d8f8"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="55" cy="12" r="3.5" fill="#13d8f8" />
            </svg>
            <span
              style={{
                fontSize: "36px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              a2m8r
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid rgba(19, 216, 248, 0.4)",
              backgroundColor: "rgba(19, 216, 248, 0.1)",
              borderRadius: "9999px",
              padding: "10px 22px",
              fontSize: "18px",
              color: "#13d8f8",
              letterSpacing: "0.08em",
            }}
          >
            <span>●</span>
            <span>AUTOMATION + CUSTOM SOFTWARE</span>
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <span>We automate the work</span>
            <span style={{ color: "#13d8f8" }}>
              you shouldn&apos;t be doing.
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              color: "#94a3b8",
              lineHeight: 1.4,
            }}
          >
            Autonomous workflows, AI agents, and custom web & mobile software
            built with clean handoff and 100% client code ownership.
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span style={{ color: "#13d8f8" }}>a2m8r.pipeline // active</span>
          <span>NDA-SAFE · 100% CODE OWNERSHIP · DEALT OVER 100 PROJECTS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}