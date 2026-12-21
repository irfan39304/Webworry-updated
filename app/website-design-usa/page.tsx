import type { Metadata } from "next";
import Link from "next/link";
import HeroDevices from "@/components/HeroDevices";
import AnswerBox from "@/components/AnswerBox";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { Icon, type IconName } from "@/components/Icon";
import { industries } from "@/lib/industries";
import { faqSchema, pageMeta } from "@/lib/seo";
import { postLink, serviceLink, keyPages } from "@/lib/links";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "Website Design & Web Development for US Small Businesses",
  description:
    "Affordable web design and web development for US small businesses. Pricing in USD, remote-first team, SEO and local-search-friendly websites from $100.",
  path: "/website-design-usa",
  keywords: ["web design for small business usa", "web development company usa", "affordable web design usa", "website design for us businesses"],
});

const points: { icon: IconName; t: string; d: string }[] = [
  { icon: "wallet", t: "Clear USD pricing", d: "Every quote is in US dollars with the scope written down, so there are no currency surprises." },
  { icon: "clock", t: "US-friendly hours", d: "We schedule calls around US business hours and reply to messages quickly on email and WhatsApp." },
  { icon: "search", t: "Local SEO structure", d: "Service and location content, schema markup and fast mobile pages to help you appear in local searches." },
  { icon: "lock", t: "Privacy-minded", d: "Simple privacy pages and cookie-conscious builds; we flag where US state privacy rules may apply to you." },
  { icon: "users", t: "Accessibility-minded", d: "Readable, keyboard-friendly layouts that follow accessibility best practice (WCAG principles)." },
  { icon: "smartphone", t: "Built for mobile", d: "Most US customers search on their phones, so every site is designed mobile-first." },
];

const faqs = [
  { q: "Where is WebWorry based?", a: "We're an independent studio based in Pakistan. We serve small businesses across the USA and worldwide, working remotely and communicating by email, WhatsApp and video calls." },
  { q: "Do you work in US time zones?", a: "We schedule calls around your business hours. Most day-to-day communication happens in writing, so projects keep moving regardless of time zones." },
  { q: "How do I pay, and in what currency?", a: "Prices are in US dollars. Accepted payment methods and the schedule are confirmed in your written quote before work begins." },
  { q: "Will my website help me show up in local US searches?", a: "We build the foundations: fast mobile pages, local content structure, metadata and schema. Pair them with a complete Google Business Profile and genuine reviews for the best local results." },
  { q: "Is my website ADA / WCAG compliant?", a: "We follow accessibility best practice, but compliance depends on your content and context. We can't give legal guarantees, so consult a legal professional if you have specific obligations." },
];

const usStates = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];

export default function UsaPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Website design and web development for US small businesses",
            provider: { "@id": `${site.url}/#organization` },
            url: `${site.url}/website-design-usa`,
            areaServed: [{ "@type": "Country", name: "United States" }, ...usStates.map((n) => ({ "@type": "State", name: n }))],
            audience: { "@type": "Audience", audienceType: "Small businesses, startups and local service providers in the USA" },
            offers: { "@type": "Offer", price: "100", priceCurrency: "USD" },
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Web design for US businesses", href: "/website-design-usa" }]}
        eyebrow="Serving the USA"
        title={
          <>
            Affordable web design &amp; development for <span className="grad">US small businesses.</span>
          </>
        }
        sub="A remote-first web development team serving businesses across the United States. Professional, mobile-friendly, SEO-ready websites from $100, with clear USD pricing and no agency overhead."
        visual={<HeroDevices design="haven-realty" phone="fixit-pro" url="yourcompany.us" chips={[{ icon: "globe", text: "Serving all 50 states" },{ icon: "clock", text: "Overlap with US hours" },{ icon: "shield", text: "USD pricing" }]} />}
      >
        <a className="btn btn-lime btn-lg shine" href="#contact" data-plan="starter">
          Get a free quote <Icon name="arrow-up-right" size={18} />
        </a>
        <Link className="btn btn-ghost btn-lg" href="/designs">
          Browse themes
        </Link>
      </PageHero>
      <AnswerBox
        q="Can a Pakistan-based team build my US business website?"
        a="Yes. WebWorry is a remote-first web development studio based in Pakistan that builds websites for small businesses across the United States. You get USD pricing from $100, written scope up front, English-language communication and working hours that overlap with the US."
        points={["Pricing and invoices in US dollars", "Calls and WhatsApp scheduled around your time zone", "Local-SEO basics built in for US searches"]}
      />

      <section className="sec" aria-labelledby="tz-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Working across time zones</span>
            <h2 id="tz-title">
              Your morning is our <span className="grad">evening.</span>
            </h2>
            <p className="lead">
              We&apos;re in Pakistan (PKT, UTC+5, no daylight saving). Here is what 9:00 am in your time zone looks like for us, so calls and WhatsApp replies are easy to plan.
            </p>
          </div>
          <div className="tz-wrap" data-reveal>
            <table className="tz">
              <caption className="sr-only">US time zones compared with Pakistan Standard Time</caption>
              <thead>
                <tr>
                  <th scope="col">Your time zone</th>
                  <th scope="col">9:00 am for you = (winter)</th>
                  <th scope="col">9:00 am for you = (summer, DST)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Eastern (New York, Miami, Atlanta)", "7:00 pm PKT", "6:00 pm PKT"],
                  ["Central (Chicago, Dallas, Houston)", "8:00 pm PKT", "7:00 pm PKT"],
                  ["Mountain (Denver, Phoenix*)", "9:00 pm PKT", "8:00 pm PKT"],
                  ["Pacific (Los Angeles, Seattle, San Francisco)", "10:00 pm PKT", "9:00 pm PKT"],
                ].map(([z, w, su]) => (
                  <tr key={z}>
                    <th scope="row">{z}</th>
                    <td>{w}</td>
                    <td>{su}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginTop: 12, fontSize: 13 }}>*Arizona does not observe daylight saving time.</p>
        </div>
      </section>

      <section className="sec" aria-labelledby="usa-why">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Built for US customers</span>
            <h2 id="usa-why">Why US businesses work with <span className="grad">WebWorry.</span></h2>
            <p className="lead">We&apos;re upfront about where we are and how we work, and we build every site with US customers and Google in mind.</p>
          </div>
          <div className="why-grid">
            {points.map((p, i) => (
              <article className="card" key={p.t} data-reveal data-spot style={d((i % 3) * 0.08)}>
                <span className="icon-box"><Icon name={p.icon} size={22} /></span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="usa-ind">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Industries</span>
            <h2 id="usa-ind">Websites for the businesses <span className="grad">Americans rely on.</span></h2>
          </div>
          <ul className="chips" data-reveal>
            {industries.map((i) => (
              <li key={i.slug}>
                <Link href={`/websites-for/${i.slug}`}>
                  <Icon name={i.icon} size={16} /> {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={faqs} title="Working with a remote web team" />
      <RelatedLinks
        groups={[
          { heading: "Services", items: ["web-development", "website-design", "seo-services"].map(serviceLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Guides", items: ["local-seo-checklist-small-business-website", "how-to-choose-a-web-developer"].map(postLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Before you decide", items: [keyPages.pricing, keyPages.about, keyPages.compare] },
        ]}
      />
      <ContactSection title={<>Let&apos;s build your <span className="grad">US business website.</span></>} />
    </>
  );
}
