import { ogImage, ogSize } from "@/lib/og";

export const alt = "Plain-English guides to getting your business online.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "WebWorry guides", title: "Plain-English guides to getting your business online.", sub: "Costs · SEO · launch checklists", c1: "#5cc8ff", c2: "#7c5cff" });
}