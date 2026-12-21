import { ogImage, ogSize } from "@/lib/og";

export const alt = "Free website checker";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Free tool", title: "How good is your website, really?", sub: "70+ checks · Speed · SEO · Security · Leads", c1: "#22c55e", c2: "#2f7bff" });
}