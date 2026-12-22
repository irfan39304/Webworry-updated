import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  let src = "";
  try {
    src = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), "public", "logo-mark.png")).toString("base64")}`;
  } catch {}
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#070710" }}>
        {src ? <img src={src} width={40} height={39} alt="" /> : <div style={{ display: "flex", color: "#5cc8ff", fontSize: 30, fontWeight: 800 }}>w.</div>}
      </div>
    ),
    { ...size },
  );
}
