import { ogImage, ogSize } from "@/lib/og";
import { getIndustry, industries } from "@/lib/industries";

export const alt = "WebWorry website design by industry";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const i = getIndustry(slug);
  return ogImage({ eyebrow: "Websites for", title: i?.headline ?? "Website design for small business", sub: "Choose a design · fixed price · from $100" });
}
