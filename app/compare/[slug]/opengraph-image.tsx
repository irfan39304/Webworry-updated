import { ogImage, ogSize } from "@/lib/og";
import { competitors, getCompetitor } from "@/lib/compare";

export const alt = "WebWorry comparison";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => competitors.map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCompetitor((await params).slug);
  return ogImage({
    eyebrow: "Honest comparison",
    title: c ? `WebWorry vs ${c.name}` : "WebWorry vs website builders",
    sub: c ? `$100 one-time vs about $${(c.businessMonthly * 36).toLocaleString("en-US")} over 3 years` : undefined,
    c1: "#22d3ee",
    c2: "#8b5cf6",
  });
}