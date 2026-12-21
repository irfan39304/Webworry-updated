import type { Metadata } from "next";
import Link from "next/link";
import PostCover from "@/components/PostCover";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { posts } from "@/lib/posts";
import { pageMeta } from "@/lib/seo";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "Website, Web Development & Local SEO Guides for Small Business",
  description:
    "Practical guides on website costs, web design vs web development, local SEO and launching a small business website. Written by the WebWorry team.",
  path: "/blog",
  keywords: ["small business website guide", "local seo guide", "website cost guide"],
});

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }]}
        eyebrow="Guides & resources"
        title={
          <>
            Website &amp; SEO advice for <span className="grad">small business owners.</span>
          </>
        }
        sub="Straightforward guides on website costs, design, development and local SEO, so you can make confident decisions."
      />
      <section className="sec blog-index" aria-label="Articles">
        <div className="wrap post-grid">
          {posts.map((p, i) => (
            <Link href={`/blog/${p.slug}`} className="card post-card" key={p.slug} data-reveal data-spot style={d((i % 3) * 0.08)}>
              <PostCover slug={p.slug} />
              <span className="tag">{p.tag}</span>
              <h2 className="post-h">{p.title}</h2>
              <p>{p.description}</p>
              <span className="more">
                {fmt(p.date)} · {p.readMinutes} min read <Icon name="arrow-up-right" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
