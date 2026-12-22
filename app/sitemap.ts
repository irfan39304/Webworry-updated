import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";
import { designs } from "@/lib/designs";
import { posts } from "@/lib/posts";
import { caseStudies } from "@/lib/work";
import { competitors } from "@/lib/compare";
import { site } from "@/lib/site";
import { heroPhoto, photo, postCoverKey } from "@/lib/photos";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(site.lastUpdated);
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly", lastModified: Date = now) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  const img = (...srcs: (string | undefined)[]) => ({ images: srcs.filter(Boolean).map((p) => `${p}`) });

  return [
    { ...u("", 1, "weekly"), ...img(photo("site/story-design"), photo("site/story-sketch"), photo("site/story-phone"), ...industries.map((i) => heroPhoto(i.slug))) },
    u("/100-dollar-website", 0.95),
    u("/pricing", 0.9),
    u("/designs", 0.9, "weekly"),
    u("/services", 0.9),
    u("/website-design-usa", 0.85),
    u("/free-website-checker", 0.85),
    u("/compare", 0.75),
    ...competitors.map((c) => u(`/compare/${c.slug}`, 0.75)),
    ...services.map((s) => u(`/services/${s.slug}`, 0.85)),
    u("/websites-for", 0.85),
    ...industries.map((i) => ({ ...u(`/websites-for/${i.slug}`, 0.8), ...img(heroPhoto(i.slug)) })),
    ...designs.map((d) => u(`/designs/${d.slug}`, 0.7)),
    u("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ ...u(`/blog/${p.slug}`, 0.65, "monthly", new Date(p.date)), ...img(photo(postCoverKey(p.slug))) })),
    ...(caseStudies.length ? [u("/work", 0.8), ...caseStudies.map((c) => ({ ...u(`/work/${c.slug}`, 0.75, "yearly", new Date(c.launched)), ...img(c.hero.src) }))] : []),
    u("/about", 0.6),
    u("/contact", 0.6),
    u("/privacy", 0.2, "yearly"),
    u("/terms", 0.2, "yearly"),
  ];
}
