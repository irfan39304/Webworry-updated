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

const font = (weight: 400 | 600) => ({
  name: "Figtree",
  data: fs.readFileSync(path.join(process.cwd(), `lib/fonts/figtree-latin-${weight}-normal.woff`)),
  weight,
  style: "normal" as const,
});

/** Branded 1200x630 share image, used for every page type. */
export function ogImage({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  const big = title.length > 48 ? 68 : title.length > 30 ? 80 : 92;
  const mark = logoUri();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#ffffff", color: "#0d1526", borderBottom: "14px solid #0b5fe0", fontFamily: "Figtree" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {mark ? <img src={mark} width={62} height={61} alt="" /> : null}
            <div style={{ display: "flex" }}>Web<span style={{ color: "#0a78ff" }}>Worry</span></div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#535e76" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ display: "flex", fontSize: big, fontWeight: 600, lineHeight: 1.06, letterSpacing: -3 }}>{title}</div>
          {sub ? <div style={{ display: "flex", fontSize: 32, color: "#535e76", lineHeight: 1.35 }}>{sub}</div> : null}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#535e76" }}>
          <div style={{ display: "flex" }}>webworry.com</div>
          <div style={{ display: "flex", color: "#0d1526", fontWeight: 600 }}>Websites from $100</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [font(400), font(600)] },
  );
}
