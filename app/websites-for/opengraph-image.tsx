import { ogImage, ogSize } from "@/lib/og";

export const alt = "Websites for every kind of small business";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Who we help", title: "Websites built for your kind of business.", sub: "10 industries · themes from $100", c1: "#22d3ee", c2: "#6366f1" });
}