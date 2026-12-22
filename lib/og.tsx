import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

let logo: string | undefined;
function logoUri() {
  if (logo !== undefined) return logo;
  try {
    logo = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), "public", "logo-mark.png")).toString("base64")}`;
  } catch {
    logo = "";
  }
  return logo;
}

const displayFont = () => fs.readFileSync(path.join(process.cwd(), "lib/fonts/sofia-sans-condensed-latin-800-normal.woff"));

/** Branded 1200x630 share image: blue field, big title and the price tag. Used for every page type. */
export function ogImage({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const big = title.length > 48 ? 84 : title.length > 30 ? 98 : 116;
  const mark = logoUri();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#1d3588", color: "#ffffff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 830, padding: 60 }}>
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 40, fontWeight: 800, background: "#ffffff", color: "#0c1230", padding: "10px 20px 10px 14px", borderRadius: 10 }}>
              {mark ? <img src={mark} width={52} height={51} alt="" /> : null}
              <div style={{ display: "flex" }}>WebWorry</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#ffd05a" }}>{eyebrow}</div>
            <div style={{ display: "flex", fontSize: big, fontWeight: 800, lineHeight: 0.96, letterSpacing: -2 }}>{title}</div>
            {sub ? <div style={{ display: "flex", fontSize: 34, color: "#e3e8ff", lineHeight: 1.3 }}>{sub}</div> : null}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#e3e8ff" }}>webworry.com</div>
        </div>
        <svg width="330" height="440" viewBox="0 0 330 440" style={{ position: "absolute", right: 40, top: 0 }}>
          <path d="M165 0 V130" stroke="#ffffff" strokeWidth="4" />
          <path d="M72 116 H282 L330 164 V440 H24 V164 Z" fill="#0c1a8c" />
          <path d="M62 104 H268 L316 152 V428 H14 V152 Z" fill="#ffd05a" />
          <circle cx="165" cy="140" r="14" fill="#1d3588" />
        </svg>
        <div style={{ position: "absolute", right: 54, top: 185, width: 302, display: "flex", flexDirection: "column", alignItems: "center", color: "#0c1230" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>from</div>
          <div style={{ display: "flex", fontSize: 146, fontWeight: 800, letterSpacing: -7, lineHeight: 1 }}>$100</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Sofia Sans Condensed", data: displayFont(), weight: 800, style: "normal" }] },
  );
}
