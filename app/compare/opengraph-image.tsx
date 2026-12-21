import { ogImage, ogSize } from "@/lib/og";

export const alt = "WebWorry vs website builders";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Honest comparisons", title: "Website builder or a pro?", sub: "WebWorry vs Wix, Squarespace and WordPress.com", c1: "#22d3ee", c2: "#6366f1" });
}