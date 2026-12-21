import { ogImage, ogSize } from "@/lib/og";

export const alt = "Web design, development, SEO and online stores.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Our services", title: "Web design, development, SEO and online stores.", sub: "For startups and small businesses", c1: "#38bdf8", c2: "#6366f1" });
}