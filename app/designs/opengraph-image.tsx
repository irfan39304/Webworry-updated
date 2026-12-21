import { ogImage, ogSize } from "@/lib/og";

export const alt = "Pick a theme you love, or go fully custom.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Themes or fully custom", title: "Pick a theme you love, or go fully custom.", sub: "12 premium themes · custom design also from $100", c1: "#f0abfc", c2: "#6366f1" });
}