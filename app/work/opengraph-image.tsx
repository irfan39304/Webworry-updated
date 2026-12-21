import { ogImage, ogSize } from "@/lib/og";

export const alt = "WebWorry case studies";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Our work", title: "Websites that work for real businesses.", sub: "Case studies from WebWorry", c1: "#22d3ee", c2: "#8b5cf6" });
}