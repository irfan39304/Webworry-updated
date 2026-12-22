import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { industries } from "@/lib/industries";
import { designs } from "@/lib/designs";
import { heroPhoto, photoAlt } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "Websites for Every Kind of Small Business",
  description:
    "Website design for restaurants, clinics, hospitals, lawyers, accountants, online stores, startups, salons, local shops and more. From $100.",
  path: "/websites-for",
  keywords: ["small business website by industry", "website for my business", "industry website design"],
});

export default function IndustriesHub() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Who we help", href: "/websites-for" }]}
        eyebrow="Who we help"
        title={<>Find the website <span className="grad">built for your business.</span></>}
        sub="Pick your industry to see what your customers look for, a theme designed for you, real examples and prices from $100."
      />
      <section className="sec sec-light" aria-label="Industries">
        <div className="wrap">
          <div className="ind-grid">
            {industries.map((ind, i) => {
              const photo = heroPhoto(ind.slug);
              const theme = designs.find((x) => x.industry === ind.slug);
              return (
                <Link className="ind-card" href={`/websites-for/${ind.slug}`} key={ind.slug} data-reveal style={d((i % 3) * 0.06)}>
                  <span className="ind-img">
                    {photo && <Image src={photo} alt={photoAlt(ind.slug, ind.name)} fill sizes="(max-width: 700px) 100vw, 33vw" />}
                    <span className="ind-ic"><Icon name={ind.icon} size={18} /></span>
                  </span>
                  <span className="ind-body">
                    <b>{ind.name}</b>
                    <span>{ind.short}</span>
                    {theme && <small>Theme: {theme.name}</small>}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="ind-missing" data-reveal>
            <div>
              <b>Don&apos;t see your business?</b>
              <span>We also build for flower shops, bakeries, food sellers and every other kind of business. Tell us what you do and we&apos;ll suggest the best fit.</span>
            </div>
            <Link className="btn btn-lime" href="/contact">
              Get a free quote <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
