import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import AnswerBox from "@/components/AnswerBox";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import PriceStrip from "@/components/PriceStrip";
import DesignCard from "@/components/DesignCard";
import ContactSection from "@/components/ContactSection";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import HeroDevices from "@/components/HeroDevices";
import { designs } from "@/lib/designs";
import { getIndustry, industries } from "@/lib/industries";
import { relatedForIndustry } from "@/lib/links";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = (): Params[] => industries.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMeta({ title: ind.metaTitle, description: ind.metaDescription, path: `/websites-for/${ind.slug}`, keywords: ind.keywords });
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const pageUrl = `${site.url}/websites-for/${ind.slug}`;
  const matching = designs.filter((x) => x.industry === ind.slug);
  // The theme made for this business first, then others that suit it too.
  const shown = [...matching, ...designs.filter((x) => x.industry !== ind.slug)].slice(0, 3);

  const [hlBefore, hlAfter] = ind.headline.includes(ind.hl) ? ind.headline.split(ind.hl) : ["", ind.headline];

  return (
    <>
      <JsonLd
        data={[
          faqSchema(ind.faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Website design for ${ind.name}`,
            serviceType: "Website design and development",
            description: ind.metaDescription,
            url: pageUrl,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Place", name: "Worldwide" }],
            offers: { "@type": "Offer", price: String(site.startingPrice), priceCurrency: "USD", url: `${site.url}/pricing` },
          },
        ]}
      />

      <PageHero
        crumbs={[{ name: "Industries", href: "/websites-for" }, { name: ind.name, href: `/websites-for/${ind.slug}` }]}
        title={
          <>
            {hlBefore}
            {ind.headline.includes(ind.hl) ? ind.hl : ""}
            {hlAfter}
          </>
        }
        sub={ind.intro}
        visual={<HeroDevices design={shown[0].slug} />}
      >
        <a className="btn btn-primary btn-lg" href="#contact" data-plan="starter">
          Get a free quote
        </a>
        <a className="btn btn-ghost btn-lg" href="#designs">
          See themes
        </a>
      </PageHero>
      <AnswerBox
        q={ind.costQ}
        a={ind.costA}
        points={ind.features.slice(0, 3)}
      />

      <section className="sec" aria-labelledby="pains-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="pains-title">{ind.painsTitle}</h2>
          </div>
          <div className="why-grid">
            {ind.pains.map((p, i) => (
              <article className="card" key={p.title} data-reveal style={d(i * 0.1)}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="must-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="must-title">{ind.mustTitle}</h2>
            <p className="lead">Whoever builds your site, make sure it has these. Ours always do.</p>
          </div>
          <ol className="must-list">
            {ind.mustHaves.map((m, i) => (
              <li key={m.t} data-reveal style={d((i % 3) * 0.07)}>
                <b>{m.t}</b>
                <span>{m.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="feat-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="feat-title">
              What you get with WebWorry
            </h2>
          </div>
          <ul className="feat-grid">
            {ind.features.map((f, i) => (
              <li key={f} data-reveal style={d((i % 3) * 0.07)}>
                <span className="tick"><Icon name="check" size={16} /></span> {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" id="designs" aria-labelledby="ind-designs">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="ind-designs">
              Designs that suit you
            </h2>
          </div>
          <div className="dgrid">
            {shown.map((ds, i) => (
              <DesignCard key={ds.slug} design={ds} index={i} />
            ))}
          </div>
        </div>
      </section>

      <PriceStrip />
      <Faq items={ind.faqs} title={`${ind.name} website questions`} id="faq" />
      <RelatedLinks groups={relatedForIndustry(ind.slug)} />
      <ContactSection
        title={
          <>
            Let&apos;s get your business online
          </>
        }
      />
    </>
  );
}
