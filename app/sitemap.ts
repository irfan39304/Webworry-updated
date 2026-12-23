import type { MetadataRoute } from "next";
import { costGuide } from "@/data/guides";
import { services } from "@/data/services";
import { absoluteUrl } from "@/data/site";

export const dynamic = "force-static";

const pages = [
  "/",
  "/services",
  "/work",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...services.map(({ slug }) => ({ url: absoluteUrl(`/services/${slug}`) })),
    {
      url: absoluteUrl(`/guides/${costGuide.slug}`),
      lastModified: costGuide.updated,
    },
  ];
}
