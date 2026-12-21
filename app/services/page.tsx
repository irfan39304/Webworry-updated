import type { Metadata } from "next";
import Link from "next/link";
import HeroDevices from "@/components/HeroDevices";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Icon, type IconName } from "@/components/Icon";
import { faqSchema, pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "Web Development, Website Design & Software Development Services",
  description:
    "Not sure which web service you need? Find the right one in seconds: new websites from $100, redesigns, landing pages, online stores, SEO, web apps and custom software.",
  path: "/services",
  keywords: ["web development services", "website design services", "software development services", "small business web development"],
});

/** Plain-language situations that point a business owner to the right service. */
const finder: { icon: IconName; need: string; answer: string; href: string; price: string }[] = [
  { icon: "rocket", need: "I don't have a website yet", answer: "Website design", href: "/services/website-design", price: "From $100" },
  { icon: "refresh", need: "My website looks old, is slow or doesn't work on phones", answer: "Website redesign", href: "/services/website-redesign", price: "From $100" },
  { icon: "zap", need: "I need one page for an ad, offer or launch", answer: "Landing page", href: "/services/landing-page-design", price: "From $100" },
  { icon: "shopping", need: "I want to sell products online", answer: "Online store", href: "/services/ecommerce-development", price: "Quoted by scope" },
  { icon: "search", need: "Customers can't find me on Google", answer: "SEO-ready website", href: "/services/seo-services", price: "Included in every site" },
  { icon: "code", need: "I need a custom website with special features", answer: "Website development", href: "/services/web-development", price: "From $100" },
  { icon: "layers", need: "I need an app, portal or booking system", answer: "Web app development", href: "/services/web-app-development", price: "Quoted by scope" },
  { icon: "briefcase", need: "I need software to run my business", answer: "Custom software", href: "/services/software-development", price: "Quoted by scope" },
];

const groups: { title: string; slugs: string[] }[] = [
  { title: "Websites", slugs: ["website-design", "website-redesign", "landing-page-design", "web-development"] },
  { title: "Sell & get found", slugs: ["ecommerce-development", "seo-services"] },
  { title: "Custom software", slugs: ["web-app-development", "software-development"] },
];

export default function ServicesPage() {
  const faqs = services.map((s) => s.faqs[0]).filter(Boolean);
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "WebWorry services",
            itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/services/${s.slug}`, name: s.name })),
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="Web development company"
        title={
          <>
            Which service do you need? <span className="grad">Find it in seconds.</span>
          </>
        }
        sub="From a $100 starter website to custom software, we build fast, secure, search-friendly websites and tools for small businesses and startups. Pick the situation that sounds like you."
        visual={<HeroDevices design="launchpad" chips={[{ icon: "code", text: "Custom builds" },{ icon: "search", text: "SEO-ready" },{ icon: "zap", text: "Fast-loading" }]} />}
      >
        <a className="btn btn-lime btn-lg shine" href="#finder">
          Find my service <Icon name="arrow-up-right" size={18} />
        </a>
        <Link className="btn btn-ghost btn-lg" href="/pricing">
          View pricing
        </Link>
      </PageHero>

      <section className="sec sec-light" id="finder" aria-labelledby="finder-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Start here</span>
            <h2 id="finder-title">
              What sounds <span className="grad">like you?</span>
            </h2>
          </div>
          <div className="finder">
            {finder.map((f, i) => (
              <Link className="finder-card" href={f.href} key={f.need} data-reveal style={d((i % 4) * 0.05)}>
                <span className="icon-box"><Icon name={f.icon} size={20} /></span>
                <span className="f-need">&ldquo;{f.need}&rdquo;</span>
                <span className="f-ans">
                  You need: <b>{f.answer}</b>
                </span>
                <span className="f-price">{f.price} <Icon name="arrow-up-right" size={14} /></span>
              </Link>
            ))}
          </div>
          <p className="finder-unsure" data-reveal>
            Still not sure? <Link href="/contact">Tell us what you need</Link> and we&apos;ll recommend the simplest option, free.
          </p>
        </div>
      </section>

      <section className="sec" aria-labelledby="all-services-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">All services</span>
            <h2 id="all-services-title">
              Everything we build, <span className="grad">in one place.</span>
            </h2>
          </div>
          <div className="svc-groups">
            {groups.map((g) => (
              <div className="svc-group" key={g.title} data-reveal>
                <h3>{g.title}</h3>
                <ul>
                  {g.slugs.map((slug) => {
                    const s = services.find((x) => x.slug === slug);
                    if (!s) return null;
                    return (
                      <li key={slug}>
                        <Link href={`/services/${slug}`}>
                          <span className="icon-box"><Icon name={s.icon} size={18} /></span>
                          <span>
                            <b>{s.name}</b>
                            <small>{s.short}</small>
                          </span>
                          <Icon name="arrow-up-right" size={16} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqs} title="Services FAQ" />
      <CtaBand />
    </>
  );
}
