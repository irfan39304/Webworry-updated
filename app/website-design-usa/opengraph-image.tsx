import { ogImage, ogSize } from "@/lib/og";

export const alt = "Websites for US small businesses from $100.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Website design USA", title: "Websites for US small businesses from $100.", sub: "USD pricing · US-hours communication", c1: "#60a5fa", c2: "#ef4444" });
}