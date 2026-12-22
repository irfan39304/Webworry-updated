import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebWorry — Affordable Website Design",
    short_name: "WebWorry",
    description: "Professional websites for small businesses, starting at $100.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [{ src: "/icon", sizes: "32x32", type: "image/png" }],
  };
}
