import type { Metadata } from "next";
import { ProofCheck } from "@/components/TrustProof";
import Link from "next/link";
import HeroDevices from "@/components/HeroDevices";
import AnswerBox from "@/components/AnswerBox";
import SplitSection from "@/components/SplitSection";
import PageHero from "@/components/PageHero";
import { DesignsShowcase, Process } from "@/components/Sections";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { packages } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { postLink, serviceLink, keyPages } from "@/lib/links";
import { steps } from "@/lib/content";
import { site } from "@/lib/site";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "$100 Website Design — Professional Websites for Small Business",
  description:
    "Get a professional, mobile-friendly, SEO-ready website for $100. Choose a ready-made design, get a fixed-price quote and launch fast. See exactly what's included.",
  path: "/100-dollar-website",
  keywords: ["$100 website", "100 dollar website", "cheap website design", "affordable website for small business", "website for $100"],
});

const starter = packages[0];
const extras = [
  "Domain name and hosting (we'll explain options and costs upfront)",
  "Online stores / e-commerce and payment setup",
  "Booking systems and custom features",
  "More than 3 pages (see Business and Growth)",
  "Extra revision rounds beyond the one included",
  "Copywriting and professional photography",
];
const fit = ["New businesses getting online for the first time", "Local service providers who need to be found and called", "Freelancers, coaches and consultants", "Businesses replacing a social-media-only presence"];
const notFit = ["Large online stores with hundreds of products", "Complex custom web apps (see software development)", "Sites needing many pages and advanced features (see Business / Growth)"];

const faqs = [
  { q: "Is the $100 website a real, finished website?", a: "Yes. It's a complete, live website of up to three pages, built from one of our professional designs and customized with your branding and content." },
  { q: "Is $100 the final price?", a: "$100 is the starting price for the Starter package. Your written quote confirms the exact scope. Domain, hosting and optional extras are separate and explained upfront." },
  { q: "Will a $100 website rank on Google?", a: "It includes basic on-page SEO and a fast, mobile-friendly build, which gives you a solid base. Rankings depend on competition, content and authority, so no one can honestly guarantee a position." },
  { q: "Can I upgrade later?", a: "Absolutely. You can add pages and features later or move to the Business or Growth packages." },
  { q: "Who is this for?", a: "Small businesses, freelancers and startups who need a credible, professional website without paying agency prices." },
];

export default function HundredDollarPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to get a professional website for $100",
            totalTime: "P7D",
            estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "100" },
            step: steps.map((st, i) => ({ "@type": "HowToStep", position: i + 1, name: st.title, text: st.text })),
          },
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "$100 Starter Website",
            description: starter.blurb,
            provider: { "@id": `${site.url}/#organization` },
            url: `${site.url}/100-dollar-website`,
            areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Place", name: "Worldwide" }],
            offers: { "@type": "Offer", price: "100", priceCurrency: "USD", url: `${site.url}/100-dollar-website` },
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "$100 Website", href: "/100-dollar-website" }]}
        eyebrow="Starter package"
        title={
          <>
            A professional website for <span className="hl">$100.</span>
          </>
        }
        sub="Choose a ready-made design, tell us about your business and get a fast, mobile-friendly, SEO-ready website at a fixed price, built by a real web development team."
        visual={<HeroDevices design="savor" phone="luxe-cuts" url="your-business.com" sticker={{ small: "all in", big: "$100" }} chips={[{ icon: "smartphone", text: "Mobile-friendly" },{ icon: "search", text: "SEO-ready" },{ icon: "zap", text: "Fast-loading" }]} />}
      >
        <a className="btn btn-lime btn-lg shine" href="#contact" data-plan="starter">
          Get my $100 website <Icon name="arrow-up-right" size={18} />
        </a>
        <Link className="btn btn-ghost btn-lg" href="/designs">
          Browse themes
        </Link>
      </PageHero>
      <AnswerBox
        q="Is a $100 website real, and what do you get?"
        a="Yes. WebWorry's Starter package is a complete, live website of up to three pages for $100: a professional ready-made design customized with your branding, mobile-friendly, with basic on-page SEO, a contact form and a WhatsApp button. Domain, hosting and optional extras are separate and explained before you pay."
        points={["Fixed price, written scope before payment", "Typical build time 5–7 days", "You own your website and content"]}
      />

      <SplitSection
        kind="restaurants"
        photo="site/story-phone"
        tone="color"
        eyebrow="See it first"
        title={<>Your business, <span className="grad">online in a week.</span></>}
        badge="Your $100 website, your colors"
        points={["Pick a ready-made design for your industry", "We add your logo, colors, text and photos", "Mobile-friendly and fast from day one"]}
      >
        <p>Move your mouse over the picture and try the color dots. That is how quickly a design can take on your brand. The $100 Starter package gives you a finished, professional website built from one of these designs.</p>
      </SplitSection>

      <section className="sec" aria-labelledby="inc-title">
        <div className="wrap detail-grid">
          <div data-reveal>
            <span className="eyebrow">What&apos;s included</span>
            <h2 id="inc-title">Everything you need to <span className="grad">get online.</span></h2>
            <ul className="checks">
              {starter.features.map((f) => (
                <li key={f}><span className="tick"><Icon name="check" size={16} /></span> {f}</li>
              ))}
            </ul>
          </div>
          <aside className="card spec" data-reveal style={d(0.1)}>
            <h3>What costs extra</h3>
            <p>We&apos;re upfront about what isn&apos;t in the $100 package, so you know before you buy:</p>
            <ul className="plain">
              {extras.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="fit-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">Is it right for you?</span>
            <h2 id="fit-title">Who the $100 website is <span className="grad">(and isn&apos;t)</span> for.</h2>
          </div>
          <div className="fit-grid">
            <div className="card" data-reveal>
              <h3>Perfect for</h3>
              <ul className="plain good">
                {fit.map((f) => (<li key={f}><Icon name="check" size={16} /> {f}</li>))}
              </ul>
            </div>
            <div className="card" data-reveal style={d(0.1)}>
              <h3>Better with another package</h3>
              <ul className="plain">
                {notFit.map((f) => (<li key={f}>{f}</li>))}
              </ul>
              <Link className="more" href="/pricing">Compare all packages <Icon name="arrow-up-right" size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      <DesignsShowcase limit={3} />
      <Process />
      <ProofCheck here="/100-dollar-website" />
      <Faq items={faqs} title="$100 website FAQs" />
      <RelatedLinks
        groups={[
          { heading: "Services", items: ["website-design", "seo-services", "landing-page-design"].map(serviceLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Guides", items: ["what-does-a-100-dollar-website-include", "how-much-does-a-website-cost"].map(postLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Before you decide", items: [keyPages.pricing, keyPages.compare, keyPages.about, keyPages.usa] },
        ]}
      />
      <ContactSection title={<>Get your <span className="grad">$100 website</span> started.</>} />
    </>
  );
}
