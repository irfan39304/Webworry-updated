import { ogImage, ogSize } from "@/lib/og";

export const alt = "A professional website for $100. Really.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "The $100 website", title: "A professional website for $100. Really.", sub: "Up to 3 pages · mobile-first · SEO-ready", c1: "#22d3ee", c2: "#8b5cf6" });
}