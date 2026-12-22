import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostCover from "@/components/PostCover";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import ReadingProgress from "@/components/ReadingProgress";
import Link from "next/link";
import { getPost, posts } from "@/lib/posts";
import { relatedForPost } from "@/lib/links";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { photo, postCoverKey } from "@/lib/photos";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => posts.map((p) => ({ slug: p.slug }));

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const base = pageMeta({ title: p.metaTitle, description: p.description, path: `/blog/${p.slug}`, keywords: p.keywords });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.date, authors: [site.name] },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          inLanguage: "en-US",
          mainEntityOfPage: `${site.url}/blog/${p.slug}`,
          image: [`${site.url}/blog/${p.slug}/opengraph-image`, `${site.url}${photo(postCoverKey(p.slug))}`],
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@id": `${site.url}/#organization` },
          keywords: p.keywords.join(", "),
          ...(p.sources ? { citation: p.sources.map((s) => s.url) } : {}),
        }}
      />
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }, { name: p.tag, href: `/blog/${p.slug}` }]}
        meta={`${p.tag} · ${fmt(p.date)} · ${p.readMinutes} min read`}
        title={p.title}
        sub={p.description}
        visual={<PostCover slug={p.slug} className="stage" priority />}
      />

      <ReadingProgress />
      <article className="sec article sec-light">
        <div className="wrap article-grid">
          <aside className="toc" aria-label="Table of contents">
            <b>In this article</b>
            <ol>
              {p.sections.map((s) => (
                <li key={s.h}>
                  <a href={`#${slugify(s.h)}`}>{s.h}</a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="prose">
            {p.sections.map((s, i) => (
              <section key={s.h} id={slugify(s.h)} className={i === 0 ? "lede-box" : undefined}>
                {i === 0 ? (
                  <span className="lede-tag"><Icon name="zap" size={14} /> Quick answer</span>
                ) : (
                  <span className="sec-num" aria-hidden="true">{String(i).padStart(2, "0")}</span>
                )}
                <h2>{s.h}</h2>
                {s.p.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>
                        <Icon name="check" size={16} /> {li}
                      </li>
                    ))}
                  </ul>
                )}
                {i === 2 && (
                  <aside className="mid-cta">
                    <div>
                      <b>Need a website without the agency price?</b>
                      <small>Professional, mobile-friendly and SEO-ready from $100. Fixed price in writing before you pay.</small>
                    </div>
                    <Link className="btn btn-primary" href="/contact">
                      Get a free quote
                    </Link>
                  </aside>
                )}
              </section>
            ))}
            {p.sources && (
              <div className="post-sources">
                <h2>Sources</h2>
                <ul>
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="byline">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark-80.webp" alt="" width={40} height={40} />
              <div>
                <b>Written by the WebWorry team</b>
                <small>Web development and website design for small businesses, from $100.</small>
              </div>
            </div>
          </div>
        </div>
      </article>

      <RelatedLinks groups={relatedForPost(p.slug)} />
      <CtaBand />
    </>
  );
}
