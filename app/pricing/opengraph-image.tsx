import { ogImage, ogSize } from "@/lib/og";

export const alt = "Clear prices. No hidden fees.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Website pricing", title: "Clear prices. No hidden fees.", sub: "Starter $100 · Business $199 · Growth $349", c1: "#22d3ee", c2: "#6366f1" });
}