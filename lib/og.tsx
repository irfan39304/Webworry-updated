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

/** Branded 1200x630 share image. Used for every page type so links look great on WhatsApp, LinkedIn, X, Slack, iMessage. */
export function ogImage(o: { eyebrow: string; title: string; sub?: string; c1?: string; c2?: string; bg?: string }) {
  const { eyebrow, title, sub, c1 = "#c8ff3e", c2 = "#7c5cff", bg = "#070710" } = o;
  const big = title.length > 48 ? 62 : title.length > 30 ? 74 : 86;
  const mark = logoUri();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 68, background: `linear-gradient(135deg, ${bg} 0%, ${bg} 55%, ${c2} 160%)`, color: "#f3f3f8" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 800 }}>
            {mark ? <img src={mark} width={64} height={63} alt="" /> : null}
            <div style={{ display: "flex" }}>WebWorry</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: bg, background: c1, padding: "10px 22px", borderRadius: 999 }}>from $100</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: c1, letterSpacing: 2, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ display: "flex", fontSize: big, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          {sub ? <div style={{ display: "flex", fontSize: 30, color: "#a2a3b8", lineHeight: 1.3 }}>{sub}</div> : null}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a2a3b8" }}>webworry.com · Mobile-friendly · SEO-ready · Fixed price</div>
      </div>
    ),
    { ...ogSize },
  );
}
