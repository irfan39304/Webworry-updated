import type { Metadata } from "next";
import Link from "next/link";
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
import Image from "next/image";
import SceneStage from "@/components/SceneStage";
import { heroPhoto, photoAlt } from "@/lib/photos";
import { getTheme, themeVars } from "@/lib/themes";
import { designs, themePhotos } from "@/lib/designs";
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
  const shown = matching.length ? matching : designs.slice(0, 2);

  const photo = heroPhoto(ind.slug);
  const [hlBefore, hlAfter] = ind.headline.includes(ind.hl) ? ind.headline.split(ind.hl) : ["", ind.headline];
  // Real photos for the look & feel board: the industry photo plus the matching theme's photos.
  const moodTheme = shown[0];
  const moodPhotos = [
    ...themePhotos(moodTheme.slug).map((src, i) => ({ src, alt: moodTheme.photos[i] })),
    ...(photo ? [{ src: photo, alt: photoAlt(ind.slug, ind.name) }] : []),
  ].slice(0, 5);

  return (
    <div className="themed" style={themeVars(getTheme(ind.slug))}>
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
        crumbs={[{ name: "Who we help", href: "/websites-for" }, { name: ind.name, href: `/websites-for/${ind.slug}` }]}
        icon={ind.icon}
        title={
          <>
            {hlBefore}
            <span className="grad">{ind.headline.includes(ind.hl) ? ind.hl : ""}</span>
            {hlAfter}
          </>
        }
        sub={ind.intro}
        visual={photo ? <SceneStage kind={ind.slug} badge={`${ind.name} website`} photo={photo} photoAlt={photoAlt(ind.slug)} priority /> : undefined}
      >
        <a className="btn btn-lime btn-lg shine" href="#contact" data-plan="starter">
          Get my $100 website <Icon name="arrow-up-right" size={18} />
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
            <span className="eyebrow">The challenge</span>
            <h2 id="pains-title">{ind.painsTitle}</h2>
          </div>
          <div className="why-grid">
            {ind.pains.map((p, i) => (
              <article className="card" key={p.title} data-reveal data-spot style={d(i * 0.1)}>
                <span className="icon-box"><Icon name="target" size={22} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {moodPhotos.length > 0 && (
        <section className="sec" aria-label={`${ind.name} website look and feel`}>
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">Look &amp; feel</span>
              <h2>
                A style that feels like <span className="grad">your business.</span>
              </h2>
              <p className="lead">Colors, imagery and layout chosen for {ind.name.toLowerCase()}, then matched to your own brand and photos.</p>
            </div>
            <div className="mood" data-reveal>
              {moodPhotos.map((m, i) => (
                <div className="tile mood-tile" key={m.src}>
                  <Image src={m.src} alt={m.alt} fill sizes={i === 0 ? "(max-width: 700px) 100vw, 600px" : "(max-width: 700px) 50vw, 300px"} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec" aria-labelledby="must-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Checklist</span>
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
            <span className="eyebrow">What&apos;s included</span>
            <h2 id="feat-title">
              What you get with <span className="grad">WebWorry.</span>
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
            <span className="eyebrow">Design options</span>
            <h2 id="ind-designs">
              Choose a design for your <span className="grad">{ind.name.toLowerCase()}.</span>
            </h2>
          </div>
          <div className="dgrid two">
            {shown.map((ds, i) => (
              <DesignCard key={ds.slug} design={ds} index={i} />
            ))}
          </div>
          <div className="center-cta" data-reveal>
            <Link className="btn btn-ghost" href="/designs">
              See all themes <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <PriceStrip />
      <Faq items={ind.faqs} title={`${ind.name} website FAQs`} id="faq" />
      <RelatedLinks groups={relatedForIndustry(ind.slug)} />
      <ContactSection
        title={
          <>
            Let&apos;s build your <span className="grad">{ind.name.toLowerCase()}</span> website.
          </>
        }
      />
    </div>
  );
}
