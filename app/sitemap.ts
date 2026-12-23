import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

const paths = [
  "/",
  "/services/",
  "/work/",
  "/pricing/",
  "/about/",
  "/contact/",
  "/privacy/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
