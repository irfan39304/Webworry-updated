import { ogImage, ogSize } from "@/lib/og";
import { designs, getDesign } from "@/lib/designs";

export const alt = "WebWorry website design";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => designs.map((d) => ({ slug: d.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDesign((await params).slug);
  return ogImage({ eyebrow: d ? `${d.name} · ${d.category}` : "Website design", title: d ? `${d.category} website design` : "Choose your website design", sub: d?.tagline, c1: d?.palette.ac2 ?? "#c8ff3e", c2: d?.palette.ac ?? "#7c5cff" });
}
