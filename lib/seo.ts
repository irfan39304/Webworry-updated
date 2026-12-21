import type { Metadata } from "next";
import { site } from "./site";

const SUFFIX = ` | ${site.name}`;

/** Keep <title> within ~60 characters so Google doesn't truncate it. Adds the brand only when it fits. */
export function fitTitle(raw: string): Metadata["title"] {
  const t = raw.trim();
  if (t.length + SUFFIX.length <= 60) return t; // layout template appends " | WebWorry"
  if (t.length <= 60) return { absolute: t }; // good length without the brand
  // try dropping trailing clauses: "(2026 Guide)", ": subtitle", " – subtitle"
  const cuts = [/\s*\([^)]*\)\s*$/, /\s*[:–—|]\s[^:–—|]*$/];
  let c = t;
  for (let i = 0; i < 3; i++) {
    for (const re of cuts) {
      const next = c.replace(re, "");
      if (next && next !== c && next.length >= 28) {
        c = next;
        if (c.length + SUFFIX.length <= 60) return c;
      }
    }
  }
  const words = t.slice(0, 58).split(" ");
  words.pop();
  return { absolute: words.join(" ") };
}

/** Keep meta descriptions at ~155 characters, cutting on a sentence or word boundary. */
export function fitDesc(raw: string): string {
  const t = raw.trim().replace(/\s+/g, " ");
  if (t.length <= 158) return t;
  const cut = t.slice(0, 158);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= 110) return cut.slice(0, sentence + 1);
  const words = t.slice(0, 155).split(" ");
  words.pop();
  return words.join(" ").replace(/[,;:\-–]$/, "") + "…";
}

export function pageMeta(opts: { title: string; description: string; path: string; keywords?: string[] }): Metadata {
  const { path, keywords } = opts;
  const title = fitTitle(opts.title);
  const description = fitDesc(opts.description);
  const plain = typeof title === "string" ? title : (title as { absolute: string }).absolute;
  const ogTitle = typeof title === "string" ? `${title}${SUFFIX}` : plain;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path, languages: { "en-US": path, "x-default": path } },
    openGraph: { type: "website", url: path, title: ogTitle, description, siteName: site.name, locale: "en_US" },
    twitter: { card: "summary_large_image", title: ogTitle, description },
  };
}

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${site.url}${it.path}`,
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
