import { ogImage, ogSize } from "@/lib/og";

export const alt = "Tell us about your business. We reply within 24 hours.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Get a free quote", title: "Tell us about your business. We reply within 24 hours.", sub: "No obligation · fixed price in writing", c1: "#4ade80", c2: "#0ea5e9" });
}