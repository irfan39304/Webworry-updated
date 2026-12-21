import { ogImage, ogSize } from "@/lib/og";
import { caseStudies, exampleStudy, getStudy } from "@/lib/work";

export const alt = "WebWorry case study";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => [...caseStudies, exampleStudy].map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getStudy((await params).slug);
  return ogImage({
    eyebrow: c ? `Case study · ${c.industry}` : "Case study",
    title: c?.client ?? "WebWorry case study",
    sub: c?.summary,
    c1: "#22d3ee",
    c2: "#8b5cf6",
  });
}
