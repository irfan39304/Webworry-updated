import { ogImage, ogSize } from "@/lib/og";

export const alt = "WebWorry case studies";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Our work", title: "Websites that work for real businesses.", sub: "Case studies from WebWorry"});
}