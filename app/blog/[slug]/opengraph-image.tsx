import { ogImage, ogSize } from "@/lib/og";
import { getPost, posts } from "@/lib/posts";

export const alt = "WebWorry guide";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  return ogImage({ eyebrow: p ? `Guide · ${p.readMinutes} min read` : "Guide", title: p?.title ?? "Website guides for small business" });
}
