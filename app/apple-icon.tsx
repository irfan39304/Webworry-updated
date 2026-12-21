import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  let src = "";
  try {
    src = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), "public", "logo-mark.png")).toString("base64")}`;
  } catch {}
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#070710" }}>
        {src ? <img src={src} width={130} height={128} alt="" /> : <div style={{ display: "flex", color: "#c8ff3e", fontSize: 100, fontWeight: 800 }}>w.</div>}
      </div>
    ),
    { ...size },
  );
}
