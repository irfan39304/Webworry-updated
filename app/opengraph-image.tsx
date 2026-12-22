import { ogImage, ogSize } from "@/lib/og";

export const alt = "WebWorry: professional websites from $100";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ eyebrow: "Web design for small businesses", title: "Professional websites for startups & small businesses", sub: "Fixed price. Yours to keep." });
}
