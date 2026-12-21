import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { WorkGrid } from "@/components/WorkTeaser";
import { Icon } from "@/components/Icon";
import { caseStudies } from "@/lib/work";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Our Work: Small Business Website Case Studies",
    description: "Real websites WebWorry has designed and built for small businesses and startups: the challenge, what we did and the results.",
    path: "/work",
  }),
  // An empty portfolio page shouldn't be indexed.
  ...(caseStudies.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our work", href: "/work" }]}
        eyebrow="Case studies"
        title={<>Websites that <span className="grad">work for real businesses.</span></>}
        sub="The challenge each client faced, what we built and what changed."
      />
      <section className="sec sec-light" aria-label="Case studies">
        <div className="wrap">
          {caseStudies.length > 0 ? (
            <WorkGrid items={caseStudies} />
          ) : (
            <div className="work-empty" data-reveal>
              <h2>Our first client stories are on the way.</h2>
              <p className="lead">
                We only publish real projects with the client&apos;s permission. Meanwhile, you can explore our themes,
                every one a full working homepage.
              </p>
              <div className="hero-cta">
                <Link className="btn btn-lime btn-lg" href="/designs">
                  Explore the themes <Icon name="arrow-up-right" size={18} />
                </Link>
                <Link className="btn btn-ghost btn-lg" href="/contact">
                  Get a free quote
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
