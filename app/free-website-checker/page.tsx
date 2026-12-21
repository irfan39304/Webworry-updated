import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SiteChecker from "@/components/SiteChecker";
import Faq from "@/components/Faq";
import RelatedLinks from "@/components/RelatedLinks";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Icon, type IconName } from "@/components/Icon";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "Free Website Checker & SEO Audit: 70+ Checks, Instant Report",
  description:
    "Free website audit for small businesses. 70+ checks for speed, SEO, mobile, security, leads and content, with a detailed plain-English report, your top fixes and a PDF download.",
  path: "/free-website-checker",
  keywords: ["free website checker", "free website audit", "website seo checker", "check my website", "website grader", "website speed test"],
});

const checks: { icon: IconName; t: string; d: string }[] = [
  { icon: "zap", t: "Speed", d: "Server response, page weight, every image, script and stylesheet, compression, caching and code that blocks the page." },
  { icon: "search", t: "SEO", d: "Titles, descriptions, headings, sitemap, robots.txt, schema, broken links, canonical tags, plus a preview of how you look on Google." },
  { icon: "smartphone", t: "Mobile & accessibility", d: "Phone setup, zoom, image descriptions, form labels, link and button names, and outdated code." },
  { icon: "shield", t: "Security", d: "HTTPS, SSL certificate expiry, security headers, insecure content, exposed software versions and outdated jQuery." },
  { icon: "phone", t: "Leads & local", d: "Phone and tap-to-call, contact options, calls to action, address, map, hours, reviews, analytics and business schema." },
  { icon: "file", t: "Content", d: "How much text you have, how easy it is to read, your most-used words, FAQs and placeholder or 'coming soon' text." },
];

const faqs = [
  {
    q: "Is the website checker really free?",
    a: "Yes. There's no sign-up and no email required. It runs over 70 automated checks, the same things a web developer would look at in a paid audit: speed and page weight, SEO setup, broken links, mobile and accessibility, SSL and security headers, contact options and content quality.",
  },
  {
    q: "What's a good website score?",
    a: "Scores of 90 to 100 are green (good), 50 to 89 orange (needs improvement) and 0 to 49 red (poor), the same bands Google uses. For a small business site, aim for 90+ in every category.",
  },
  {
    q: "Why is my speed score lower than I expected?",
    a: "Many customers browse on phones over mobile data, so a heavy page or slow server hurts. Large images, page builders with lots of scripts, pop-ups and cheap hosting are the most common causes of a low score.",
  },
  {
    q: "Why did my score change when I ran it again?",
    a: "Each run measures your server as it responds right now, so busy moments and network conditions can move the speed score a few points. Run it two or three times and look at the trend rather than one number.",
  },
  {
    q: "Does a high score guarantee I'll rank on Google?",
    a: "No. Speed and technical SEO are foundations, not guarantees. Rankings also depend on your content, how relevant you are to the search, reviews, local signals and links from other sites. But a slow or broken site makes ranking much harder.",
  },
  {
    q: "Do you store the website address I enter?",
    a: "No. Our server opens the public page to run the checks and sends the report straight back to you. We don't store the address or the report unless you choose to contact us.",
  },
];

export default function CheckerPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "WebWorry Free Website Checker",
            url: `${site.url}/free-website-checker`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            provider: { "@id": `${site.url}/#organization` },
          },
          faqSchema(faqs),
        ]}
      />
      <PageHero
        crumbs={[{ name: "Free website checker", href: "/free-website-checker" }]}
        eyebrow="Free tool · no sign-up"
        title={<>How good is your website, <span className="grad">really?</span></>}
        sub="A full audit with 70+ checks in about 15 seconds: speed, SEO, mobile, security, leads and content. You get a grade, your top fixes, a Google preview and a detailed report you can download as a PDF."
      />

      <section className="sec ck-sec" aria-label="Website checker">
        <div className="wrap">
          <SiteChecker />
        </div>
      </section>

      <section className="sec sec-light" aria-labelledby="ck-what">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">What we check</span>
            <h2 id="ck-what">
              Six areas that decide whether <span className="grad">visitors become customers.</span>
            </h2>
          </div>
          <div className="why-grid">
            {checks.map((c, i) => (
              <article className="card" key={c.t} data-reveal style={d(i * 0.08)}>
                <span className="icon-box"><Icon name={c.icon} size={22} /></span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="ck-why">
        <div className="wrap split-text">
          <div data-reveal>
            <span className="eyebrow">Why it matters</span>
            <h2 id="ck-why">
              Slow, clunky websites <span className="grad">quietly lose customers.</span>
            </h2>
          </div>
          <div className="prose" data-reveal style={d(0.1)}>
            <p>
              Most small business customers find you on a phone. If the page takes several seconds to appear, jumps
              around while loading or is hard to tap, many of them simply go back and pick the next result. You never
              see those lost inquiries, which is why it&apos;s worth checking.
            </p>
            <p>
              Google also uses page experience and mobile-friendliness as part of how it ranks pages. A fast,
              well-structured site won&apos;t rank on speed alone, but a slow or broken one starts at a disadvantage.
            </p>
            <p>
              The good news: the most common problems (oversized images, too many plugins, missing titles and
              descriptions, poor contrast) are straightforward to fix. If your report shows a lot of red, a clean
              rebuild is often cheaper than patching an old site.
            </p>
          </div>
        </div>
      </section>

      <Faq items={faqs} title="Website checker questions" />
      <RelatedLinks
        groups={[
          {
            heading: "Fix what you find",
            items: [
              { href: "/services/website-redesign", title: "Website redesign" },
              { href: "/services/seo-services", title: "SEO services" },
              { href: "/100-dollar-website", title: "The $100 website" },
            ],
          },
          {
            heading: "Learn more",
            items: [
              { href: "/blog/website-launch-checklist", title: "Website launch checklist" },
              { href: "/blog/local-seo-checklist-small-business-website", title: "Local SEO checklist" },
              { href: "/compare", title: "WebWorry vs website builders" },
            ],
          },
        ]}
      />
      <CtaBand />
    </>
  );
}
