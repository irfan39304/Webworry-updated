import { costOver } from "@/lib/runningCosts";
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
    sub: c ? `$${costOver(3)[0]} to $${costOver(3)[1]} vs about $${(c.businessMonthly * 36).toLocaleString("en-US")} over 3 years` : undefined,
  });
}