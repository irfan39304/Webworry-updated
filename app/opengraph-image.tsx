import { ImageResponse } from "next/og";

export const alt = "WebWorry — Professional websites from $100";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #070710 0%, #151033 60%, #1f1450 100%)",
          color: "#f3f3f8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 38, fontWeight: 800 }}>
          <div
            style={{
              display: "flex",
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "#c8ff3e",
              color: "#070710",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
            }}
          >
            w.
          </div>
          <div style={{ display: "flex" }}>webworry.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
            Professional websites
          </div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
            <span style={{ display: "flex", marginRight: 22 }}>from just</span>
            <span style={{ display: "flex", color: "#c8ff3e" }}>$100</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 30, color: "#a2a3b8" }}>
          Mobile-friendly · SEO-ready · Fixed price · webworry.com
        </div>
      </div>
    ),
    { ...size },
  );
}
