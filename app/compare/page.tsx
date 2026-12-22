import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { costOver, runningCostsText } from "@/lib/runningCosts";
import { Icon } from "@/components/Icon";
import { competitors, pricesChecked } from "@/lib/compare";
import { pageMeta } from "@/lib/seo";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "WebWorry vs Wix, Squarespace & WordPress: Honest Comparisons",
  description:
    "Website builder or a professional website? Honest comparisons of WebWorry vs Wix, Squarespace and WordPress.com: real 3-year costs, time, SEO, speed and ownership.",
  path: "/compare",
  keywords: ["website builder vs web designer", "wix vs web designer", "squarespace vs web designer", "best website option for small business"],
});

export default function CompareHub() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Compare", href: "/compare" }]}
        eyebrow={`Honest comparisons · prices checked ${pricesChecked}`}
        title={<>Website builder or a pro? <span className="grad">Compare honestly.</span></>}
        sub="Builders like Wix, Squarespace and WordPress.com are great for some businesses. Here's when they make sense, when they don't, and what each really costs over time."
      />
      <section className="sec sec-light" aria-label="Comparisons">
        <div className="wrap">
          <div className="cmp-cards">
            {competitors.map((c, i) => (
              <Link className="card cmp-card" href={`/compare/${c.slug}`} key={c.slug} data-reveal style={d(i * 0.08)}>
                <small>{c.kind}</small>
                <h2>WebWorry vs {c.name}</h2>
                <p>{c.intro}</p>
                <dl>
                  <div><dt>{c.name}, 3 years</dt><dd>${(c.businessMonthly * 36).toLocaleString("en-US")}+</dd></div>
                  <div className="us"><dt>WebWorry, 3 years</dt><dd>${costOver(3)[0]}–${costOver(3)[1]}</dd></div>
                </dl>
                <span className="more">Read the comparison <Icon name="arrow-up-right" size={15} /></span>
              </Link>
            ))}
          </div>
          <p className="fine cmp-src">
            Builder figures use each platform&apos;s entry plan for a business with its own domain, billed yearly, for 36
            months, before domain renewals and add-ons. WebWorry&apos;s figure is the $100 starting price plus three years
            of domain and hosting: {runningCostsText}.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
