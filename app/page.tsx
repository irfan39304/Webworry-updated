import Hero from "@/components/Hero";
import { Process, Industries } from "@/components/Sections";
import ThemePreview from "@/components/ThemePreview";
import OtherProjects from "@/components/OtherProjects";
import PriceStrip from "@/components/PriceStrip";
import { WhyUs, TrustSeals } from "@/components/TrustProof";
import WorkTeaser from "@/components/WorkTeaser";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { faqs, packages } from "@/lib/content";
import { faqSchema } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const homeSchema = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: "WebWorry — Web Development & Website Design",
    url: site.url,
    image: `${site.url}/opengraph-image`,
    description: site.description,
    email: site.email,
    telephone: site.telephone,
    priceRange: "$100 - $499+",
    areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Place", name: "Worldwide" }],
    provider: { "@id": `${site.url}/#organization` },
    serviceType: services.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website packages",
      itemListElement: packages.map((p) => ({
        "@type": "Offer",
        name: `${p.name} website package`,
        description: p.blurb,
        url: `${site.url}/pricing`,
        price: String(p.price),
        priceCurrency: "USD",
        itemOffered: { "@type": "Service", name: `${p.name} website design`, description: p.features.join("; ") },
      })),
    },
  },
  faqSchema(faqs),
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <ThemePreview />
      <TrustSeals />
      <PriceStrip />
      <WhyUs />
      <Process />
      <WorkTeaser />
      <Industries />
      <OtherProjects />
      <Faq items={faqs} title="Website design questions, answered." />
      <ContactSection />
    </>
  );
}
