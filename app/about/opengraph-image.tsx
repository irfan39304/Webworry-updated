import { ogImage, ogSize } from "@/lib/og";

export const alt = "Professional websites without the agency price tag.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "About WebWorry", title: "Professional websites without the agency price tag.", sub: "Fixed price · written scope · you own it"});
}