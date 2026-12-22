import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import AnswerBox from "@/components/AnswerBox";
import Faq from "@/components/Faq";
import RelatedLinks from "@/components/RelatedLinks";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { competitors, getCompetitor, pricesChecked } from "@/lib/compare";
import { costOver, runningCostsText } from "@/lib/runningCosts";
import { faqSchema, pageMeta } from "@/lib/seo";
import { d } from "@/lib/ui";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => competitors.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCompetitor(slug);
  if (!c) return {};
  return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/compare/${c.slug}`, keywords: [`webworry vs ${c.name.toLowerCase()}`, `${c.name.toLowerCase()} alternative`, `${c.name.toLowerCase()} vs web designer`, `${c.name.toLowerCase()} cost for small business`] });
}

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCompetitor(slug);
  if (!c) notFound();
  const threeYears = c.businessMonthly * 36;
  const longest = Math.max(threeYears, costOver(3)[1]);
  const bar = (cost: number) => `${Math.round((cost / longest) * 100)}%`;
  const others = competitors.filter((o) => o.slug !== c.slug);

  return (
    <>
      <JsonLd data={faqSchema(c.faqs)} />
      <PageHero
        crumbs={[{ name: "Compare", href: "/compare" }, { name: `WebWorry vs ${c.name}`, href: `/compare/${c.slug}` }]}
        eyebrow={`Side by side · prices checked ${pricesChecked}`}
        title={<>WebWorry vs {c.name}: <span className="grad">which is right for you?</span></>}
        sub={c.intro}
      >
        <Link className="btn btn-lime btn-lg" href="/contact">
          Get a free quote <Icon name="arrow-up-right" size={18} />
        </Link>
        <Link className="btn btn-ghost btn-lg" href="/free-website-checker">
          Check your current site
        </Link>
      </PageHero>

      <AnswerBox q={`Should I use ${c.name} or hire WebWorry?`} a={c.verdict} />

      <section className="sec sec-light" aria-labelledby="cmp-table-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Side by side</span>
            <h2 id="cmp-table-title">
              {c.name} vs WebWorry, <span className="grad">point by point.</span>
            </h2>
          </div>
          <div className="cmp-table" role="table" aria-label={`${c.name} compared with WebWorry`} data-reveal>
            <div className="cmp-row cmp-head" role="row">
              <span role="columnheader"><span className="sr-only">Compare</span></span>
              <span role="columnheader">{c.name}</span>
              <span role="columnheader" className="cmp-us">WebWorry</span>
            </div>
            {c.rows.map((r) => (
              <div className="cmp-row" role="row" key={r.label}>
                <b role="rowheader">{r.label}</b>
                <span role="cell" data-label={c.name}>{r.them}</span>
                <span role="cell" className="cmp-us" data-label="WebWorry">{r.us}</span>
              </div>
            ))}
          </div>
          <p className="fine cmp-src">
            {c.name} prices are published US prices with yearly billing, checked {pricesChecked}. They change often and
            vary by country, so check <a href={c.pricingUrl} target="_blank" rel="noopener nofollow">{c.name}&apos;s pricing page</a> for
            today&apos;s figures.
          </p>
        </div>
      </section>

      <section className="sec" aria-labelledby="cmp-cost-title">
        <div className="wrap split-text">
          <div data-reveal>
            <span className="eyebrow">The real cost</span>
            <h2 id="cmp-cost-title">
              What you pay <span className="grad">over three years.</span>
            </h2>
            <p className="lead">
              Small bills add up on both sides, so here are both: {c.name}&apos;s entry plan for a business with its own
              domain, and our Starter site with the domain and hosting you&apos;d pay other companies for.
            </p>
          </div>
          <div data-reveal style={d(0.1)}>
            <div className="cost-bars">
              <div className="cb">
                <span>{c.name} (${c.businessMonthly}/mo × 36)</span>
                <i style={{ "--w": bar(threeYears) } as React.CSSProperties}><b>${threeYears.toLocaleString("en-US")}</b></i>
              </div>
              <div className="cb us">
                <span>WebWorry Starter, plus 3 years of domain and hosting</span>
                <i style={{ "--w": bar(costOver(3)[1]) } as React.CSSProperties}><b>${costOver(3)[0]}–${costOver(3)[1]}</b></i>
              </div>
            </div>
            <ul className="plan-chips" aria-label={`${c.name} plans`}>
              {c.plans.map((p) => (
                <li key={p.name}><b>{p.name}</b> {p.price}</li>
              ))}
            </ul>
            <p className="fine">
              {c.name}&apos;s figure is the plan only, before domain renewals, paid apps or add-ons. WebWorry&apos;s is the $100 starting
              price, paid once, plus domain and hosting: {runningCostsText}. Our bar shows the high end.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-light" aria-labelledby="cmp-about-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">About {c.name}</span>
            <h2 id="cmp-about-title">What {c.name} does well, <span className="grad">and the trade-offs.</span></h2>
          </div>
          <div className="prose" data-reveal style={{ maxWidth: 780 }}>
            {c.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="choose-grid">
            <div className="card choose" data-reveal>
              <h3>Choose {c.name} if…</h3>
              <ul>
                {c.chooseThem.map((t) => (
                  <li key={t}><Icon name="check" size={16} /> {t}</li>
                ))}
              </ul>
            </div>
            <div className="card choose us" data-reveal style={d(0.1)}>
              <h3>Choose WebWorry if…</h3>
              <ul>
                {c.chooseUs.map((t) => (
                  <li key={t}><Icon name="check" size={16} /> {t}</li>
                ))}
              </ul>
              <Link className="btn btn-lime" href="/contact">
                Get my $100 website <Icon name="arrow-up-right" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Faq items={c.faqs} title={`WebWorry vs ${c.name} FAQs`} />
      <RelatedLinks
        groups={[
          { heading: "Other comparisons", items: others.map((o) => ({ href: `/compare/${o.slug}`, title: `WebWorry vs ${o.name}` })) },
          {
            heading: "Before you decide",
            items: [
              { href: "/blog/how-much-does-a-website-cost", title: "How much does a website cost?" },
              { href: "/100-dollar-website", title: "What the $100 website includes" },
              { href: "/designs", title: "Browse the themes" },
            ],
          },
        ]}
      />
      <CtaBand />
    </>
  );
}
