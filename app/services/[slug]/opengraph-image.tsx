import { ogImage, ogSize } from "@/lib/og";
import { getService, services } from "@/lib/services";

export const alt = "WebWorry service";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  return ogImage({ eyebrow: "Service", title: s?.h1 ?? "Web development services", sub: "Fixed-price websites and software · from $100" });
}
