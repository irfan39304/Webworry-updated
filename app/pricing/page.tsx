import type { Metadata } from "next";
import { ProofCheck } from "@/components/TrustProof";
import HeroDevices from "@/components/HeroDevices";
import SplitSection from "@/components/SplitSection";
import PageHero from "@/components/PageHero";
import Pricing from "@/components/Pricing";
import PriceBuilder from "@/components/PriceBuilder";
import MarketCompare from "@/components/MarketCompare";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { faqs, packages } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { postLink, serviceLink, keyPages } from "@/lib/links";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Website Design Pricing — Packages from $100",
  description:
    "Transparent website design pricing: Starter $100 (3 pages), Business $199 (8 pages), Growth $349 (12 pages). Fixed-price quotes, no hidden fees.",
  path: "/pricing",
  keywords: ["website design pricing", "website packages", "cheap website packages", "how much does a website cost"],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs.slice(0, 6)),
          {
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            name: "WebWorry website packages",
            url: `${site.url}/pricing`,
            itemListElement: packages.map((p) => ({
              "@type": "Offer",
              name: `${p.name} website package`,
              price: String(p.price),
              priceCurrency: "USD",
              description: p.features.join("; "),
            })),
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Pricing", href: "/pricing" }]}
        eyebrow="Simple pricing"
        title={
          <>
            Website packages from <span className="hl">$100.</span>
          </>
        }
        sub="Three clear packages with the scope written down before you pay. Start small, upgrade whenever your business is ready."
        visual={<HeroDevices design="shoply" phone="brightside" sticker={{ small: "from", big: "$100" }} chips={[{ icon: "check", text: "Fixed price" },{ icon: "shield", text: "You own it" },{ icon: "zap", text: "5–7 day launch" }]} />}
      />
      <Pricing id="pricing" />
      <PriceBuilder />
      <MarketCompare id="compare-pricing" />
      <ProofCheck />
      <Faq items={faqs.slice(0, 7)} title="Pricing questions" />
      <RelatedLinks
        groups={[
          { heading: "Services", items: ["website-design", "web-development", "ecommerce-development"].map(serviceLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Guides", items: ["how-much-does-a-website-cost", "what-does-a-100-dollar-website-include"].map(postLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Before you decide", items: [keyPages.hundred, keyPages.compare, keyPages.checker, keyPages.about] },
        ]}
      />
      <SplitSection kind="online-stores" tone="sun" eyebrow="Start small" title={<>Grow when you&apos;re <span className="grad">ready.</span></>} badge="From $100, upgrade any time" points={["Start with the $100 Starter site", "Add pages, a shop or booking later", "No contracts, you own your website"]}>
        <p>Most customers begin with the Starter package and upgrade as the business grows. You never pay for something you do not need yet.</p>
      </SplitSection>
      <ContactSection />
    </>
  );
}
