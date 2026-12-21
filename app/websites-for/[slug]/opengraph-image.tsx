import { ogImage, ogSize } from "@/lib/og";
import { getIndustry, industries } from "@/lib/industries";
import { getTheme } from "@/lib/themes";

export const alt = "WebWorry website design by industry";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const i = getIndustry(slug);
  const t = getTheme(slug);
  return ogImage({ eyebrow: "Websites for", title: i?.headline ?? "Website design for small business", sub: "Choose a design · fixed price · from $100", c1: t.dark ? t.t1 : t.t2, c2: t.t1, bg: t.dark ? t.tb : "#0b0b14" });
}
