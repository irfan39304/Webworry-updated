import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeroDevices from "@/components/HeroDevices";
import MiniProcess from "@/components/MiniProcess";
import AnswerBox from "@/components/AnswerBox";
import SplitSection from "@/components/SplitSection";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { getService, services } from "@/lib/services";
import { relatedForService } from "@/lib/links";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

const serviceScene: Record<string, "startups" | "photographers" | "online-stores" | "real-estate" | "professional-services" | "clinics"> = {
  "web-development": "startups",
  "website-design": "photographers",
  "software-development": "professional-services",
  "web-app-development": "startups",
  "ecommerce-development": "online-stores",
  "website-redesign": "real-estate",
  "seo-services": "clinics",
  "landing-page-design": "online-stores",
};

const serviceDesign: Record<string, string> = {
  "web-development": "launchpad",
  "website-design": "lens-and-light",
  "software-development": "launchpad",
  "web-app-development": "launchpad",
  "ecommerce-development": "shoply",
  "website-redesign": "brightside",
  "seo-services": "haven-realty",
  "landing-page-design": "studio-nine",
};

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, keywords: s.keywords });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <>
      <JsonLd
        data={[
          faqSchema(s.faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            description: s.metaDescription,
            url: `${site.url}/services/${s.slug}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Place", name: "Worldwide" }],
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }, { name: s.name, href: `/services/${s.slug}` }]}
        eyebrow={s.priceNote}
        icon={s.icon}
        title={s.h1}
        sub={s.intro}
        visual={<HeroDevices design={serviceDesign[s.slug] ?? "launchpad"} chips={[{ icon: "zap", text: "Fast-loading" },{ icon: "search", text: "SEO-ready" },{ icon: "smartphone", text: "Mobile-first" }]} />}
      >
        <a className="btn btn-lime btn-lg shine" href="#contact" data-plan="starter">
          Get a free quote <Icon name="arrow-up-right" size={18} />
        </a>
        <Link className="btn btn-ghost btn-lg" href="/designs">
          Browse themes
        </Link>
      </PageHero>
      <AnswerBox q={`What is ${s.name.toLowerCase()} at WebWorry?`} a={s.intro} points={[s.priceNote]} />

      <SplitSection kind={serviceScene[s.slug] ?? "startups"} photo={`services/${s.slug}`} tone="sun" flip eyebrow="What you get" title={<>{s.name} that <span className="grad">looks great and works hard.</span></>} badge={`${s.name} by WebWorry`} points={s.builds.slice(0, 4)}>
        <p>{s.priceNote}</p>
      </SplitSection>

      <section className="sec" aria-labelledby="overview-title">
        <div className="wrap split-text">
          <div data-reveal>
            <span className="eyebrow">Overview</span>
            <h2 id="overview-title">
              {s.name} done <span className="grad">properly.</span>
            </h2>
            <MiniProcess />
          </div>
          <div className="prose" data-reveal style={d(0.1)}>
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="builds-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">What we build</span>
            <h2 id="builds-title">
              {s.name} services <span className="grad">we offer.</span>
            </h2>
          </div>
          <ul className="feat-grid">
            {s.builds.map((b, i) => (
              <li key={b} data-reveal style={d((i % 3) * 0.07)}>
                <span className="tick"><Icon name="check" size={16} /></span> {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="why-s-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Why WebWorry</span>
            <h2 id="why-s-title">
              Why choose us for <span className="grad">{s.name.toLowerCase()}?</span>
            </h2>
          </div>
          <div className="why-grid">
            {s.why.map((w, i) => (
              <article className="card" key={w.t} data-reveal data-spot style={d(i * 0.1)}>
                <span className="icon-box"><Icon name={s.icon} size={22} /></span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </article>
            ))}
          </div>
          <div className="tech" data-reveal>
            <span>Technology we use</span>
            <ul>
              {s.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="forwho" data-reveal>
            <h3>Who it&apos;s for</h3>
            <ul>
              {s.forWho.map((f) => (
                <li key={f}><Icon name="check" size={16} /> {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq items={s.faqs} title={`${s.name} FAQs`} />
      <RelatedLinks groups={relatedForService(s.slug)} />
      <ContactSection title={<>Talk to us about <span className="grad">{s.name.toLowerCase()}.</span></>} />
    </>
  );
}
