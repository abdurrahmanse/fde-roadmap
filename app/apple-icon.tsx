import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 55%, #7c3aed 100%)",
          border: "2px solid rgba(255,255,255,0.28)",
        }}
      >
        <svg viewBox="0 0 32 32" width="118" height="118" fill="none">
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
          <circle cx="13.5" cy="13" r="1.8" fill="#c7d2fe" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
