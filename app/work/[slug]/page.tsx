import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import BaSlider from "@/components/BaSlider";
import DesignPreview from "@/components/DesignPreview";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { caseStudies, exampleStudy, getStudy } from "@/lib/work";
import { getDesign } from "@/lib/designs";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => [...caseStudies, exampleStudy].map((c) => ({ slug: c.slug }));

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long" });

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getStudy(slug);
  if (!c) return {};
  const meta = pageMeta({ title: `${c.client}: ${c.industry} Website Case Study`, description: c.summary, path: `/work/${c.slug}` });
  return c.slug === exampleStudy.slug ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getStudy(slug);
  if (!c) notFound();
  const isExample = c.slug === exampleStudy.slug;
  const theme = c.themeSlug ? getDesign(c.themeSlug) : undefined;

  return (
    <>
      {!isExample && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${c.client}: ${c.industry} website case study`,
            description: c.summary,
            datePublished: c.launched,
            image: `${site.url}${c.hero.src}`,
            mainEntityOfPage: `${site.url}/work/${c.slug}`,
            author: { "@id": `${site.url}/#organization` },
            publisher: { "@id": `${site.url}/#organization` },
            about: { "@type": "Organization", name: c.client, ...(c.url ? { url: c.url } : {}) },
          }}
        />
      )}

      {isExample && (
        <div className="example-banner" role="note">
          <Icon name="info" size={16} /> Example layout with a fictional business and made-up numbers. Real case studies
          only appear once added in <code>lib/work.ts</code>. This page is hidden from Google.
        </div>
      )}

      <PageHero
        crumbs={[{ name: "Our work", href: "/work" }, { name: c.client, href: `/work/${c.slug}` }]}
        eyebrow={`${c.industry} · ${c.location}`}
        title={c.client}
        sub={c.summary}
        visual={
          <div className="cs-hero-img">
            <Image src={c.hero.src} alt={c.hero.alt} fill priority sizes="(max-width: 900px) 100vw, 560px" />
          </div>
        }
      >
        {c.url && (
          <a className="btn btn-lime btn-lg" href={c.url} target="_blank" rel="noopener">
            Visit the live site <Icon name="arrow-up-right" size={18} />
          </a>
        )}
        <Link className="btn btn-ghost btn-lg" href="/contact">
          Start a project like this
        </Link>
      </PageHero>

      <section className="cs-facts" aria-label="Project facts">
        <div className="wrap">
          <dl>
            <div><dt>Industry</dt><dd>{c.industry}</dd></div>
            <div><dt>Location</dt><dd>{c.location}</dd></div>
            <div><dt>Built in</dt><dd>{c.timeline}</dd></div>
            <div><dt>Launched</dt><dd>{fmt(c.launched)}</dd></div>
            <div className="wide"><dt>What we did</dt><dd>{c.services.join(" · ")}</dd></div>
          </dl>
        </div>
      </section>

      {c.results && c.results.length > 0 && (
        <section className="sec cs-results" aria-labelledby="results-title">
          <div className="wrap">
            <h2 id="results-title" className="sr-only">Results</h2>
            <ul>
              {c.results.map((r, i) => (
                <li key={r.label} data-reveal style={d(i * 0.08)}>
                  <b>{r.value}</b>
                  <span>{r.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="sec sec-light" aria-labelledby="story-title">
        <div className="wrap cs-story">
          <div data-reveal>
            <span className="eyebrow">The challenge</span>
            <h2 id="story-title">Where they started.</h2>
            {c.challenge.map((p) => (
              <p className="lead" key={p}>{p}</p>
            ))}
          </div>
          <div className="card cs-approach" data-reveal style={d(0.1)}>
            <span className="eyebrow">What we did</span>
            <ol>
              {c.approach.map((a, i) => (
                <li key={a}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {(c.beforeAfter || theme) && (
        <section className="sec ba-sec" aria-labelledby="result-title">
          <div className="wrap">
            <div className="head center" data-reveal>
              <span className="eyebrow">{c.beforeAfter ? "Drag to compare" : "The finished homepage"}</span>
              <h2 id="result-title">
                {c.beforeAfter ? <>Before and <span className="grad">after.</span></> : <>The new <span className="grad">website.</span></>}
              </h2>
            </div>
            <div className="ba-frame" data-reveal>
              <div className="bbar">
                <i /><i /><i />
                <span><Icon name="lock" size={11} /> {c.url ? c.url.replace(/^https?:\/\//, "") : "client-website.com"}</span>
              </div>
              {c.beforeAfter ? (
                <BaSlider
                  before={<Image src={c.beforeAfter.before} alt="" fill sizes="1040px" style={{ objectFit: "cover", objectPosition: "top" }} />}
                  after={<Image src={c.beforeAfter.after} alt={`New ${c.client} website`} fill sizes="1040px" style={{ objectFit: "cover", objectPosition: "top" }} />}
                />
              ) : (
                theme && <DesignPreview design={theme} />
              )}
            </div>
          </div>
        </section>
      )}

      {c.gallery && c.gallery.length > 0 && (
        <section className="sec sec-light" aria-label="Project gallery">
          <div className="wrap cs-gallery">
            {c.gallery.map((g, i) => (
              <figure key={g.src} data-reveal style={d(i * 0.08)}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {c.quote && (
        <section className="sec" aria-label="What the client said">
          <div className="wrap">
            <figure className="cs-quote" data-reveal>
              <blockquote>&ldquo;{c.quote.text}&rdquo;</blockquote>
              <figcaption>
                {c.quote.photo && <Image src={c.quote.photo} alt="" width={56} height={56} />}
                <span>
                  <b>{c.quote.name}</b>
                  <small>{c.quote.role}</small>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
