import { ImageResponse } from "next/og";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";

export const socialCardSize = {
  width: 1200,
  height: 630,
};

export function renderSocialCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 18% 12%, rgba(37, 99, 235, 0.36), transparent 52%), radial-gradient(circle at 86% 80%, rgba(6, 182, 212, 0.28), transparent 52%), linear-gradient(135deg, #060911 0%, #091124 52%, #060a14 100%)",
          color: "#f4f7fb",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                background: "linear-gradient(135deg, #2563eb 0%, #0284c7 55%, #06b6d4 100%)",
                border: "1px solid rgba(255,255,255,0.28)",
              }}
            >
              <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
                <path
                  d="M7.5 22L13.5 13L18 17.5L24.5 9.5"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19.5 9.5H24.5V14.5"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="7.5" cy="22" r="2.2" fill="#ffffff" />
                <circle cx="13.5" cy="13" r="1.8" fill="#bae6fd" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>
                FDE Roadmap
              </span>
              <span style={{ fontSize: 13, color: "#7dd3fc", letterSpacing: "0.08em" }}>
                INTERACTIVE CURRICULUM
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(56, 189, 248, 0.16)",
              border: "1px solid rgba(56, 189, 248, 0.4)",
              color: "#bae6fd",
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            {totalDays} Days · {phases.length} Phases · {totalHours}h
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            From Junior Developer to Forward Deployed Engineer.
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#a4a4be",
              maxWidth: 840,
            }}
          >
            Master Web Foundations, TypeScript, React, Next.js, Design Systems, Testing, Production
            Performance &amp; Customer Engineering.
          </div>
        </div>

        {/* Bottom pill bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["Bento Explorer", "Dependency Graph", "10 Capstone Builds", "Progress Radar"].map(
              (label) => (
                <span
                  key={label}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    fontSize: 14,
                    color: "#e2e8f0",
                  }}
                >
                  {label}
                </span>
              ),
            )}
          </div>
          <span style={{ fontSize: 15, color: "#38bdf8", fontWeight: 600 }}>
            fde-roadmap.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...socialCardSize },
  );
}
