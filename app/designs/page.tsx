import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DesignCard from "@/components/DesignCard";
import { CustomDesignCard } from "@/components/DesignChoice";
import PreviewForm from "@/components/PreviewForm";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { Icon } from "@/components/Icon";
import { designs } from "@/lib/designs";
import { pageMeta, faqSchema } from "@/lib/seo";
import { serviceLink, industryLink } from "@/lib/links";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Website Themes & Custom Website Design from $100",
  description: `Browse ${designs.length} premium website themes for restaurants, salons, contractors, clinics, real estate, stores and startups, or get a fully custom design. Both start from $100.`,
  path: "/designs",
  keywords: ["website themes", "website design templates", "custom website design", "website designs for small business", "choose website design"],
});

const faqs = [
  { q: "Do I have to pick one of your themes?", a: "No. Themes are a fast starting point, not a limit. You can choose a theme, mix sections from several, or ask for a completely custom design made from scratch." },
  { q: "How does a custom design work?", a: "Send us websites you like, a Pinterest board, your logo or a rough sketch. We design an original layout around your brand, share it with you for feedback, then build it. You get a fixed price before any work starts." },
  { q: "Is a custom design also $100?", a: "A custom Starter website (up to 3 pages) starts at $100, the same as a theme. Bigger custom projects with more pages or features get a fixed quote first." },
  { q: "Can I change a theme's colors, fonts and photos?", a: "Yes. Every theme is fully tailored: your colors, fonts, words, logo and photos. Nobody will know it started as a theme." },
  { q: "What are the photos in the previews?", a: "Previews use sample brands and licensed stock photos so you can see the feel of each theme. Your site uses your own content, your own photos, or licensed images we pick with you." },
];

export default function DesignsPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "WebWorry website themes",
            itemListElement: designs.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/designs/${d.slug}`, name: `${d.name}: ${d.category}` })),
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Themes", href: "/designs" }]}
        eyebrow={`${designs.length} premium themes + custom design`}
        title={
          <>
            Pick a theme you love, or <span className="hl">go fully custom.</span>
          </>
        }
        sub="Type your business name and pick your color to try all of them on. Prefer something original? We'll design it from scratch. Both start from $100."
      >
        <a className="btn btn-lime btn-lg shine" href="#themes">
          Try them on <Icon name="chevron" size={18} />
        </a>
        <a className="btn btn-ghost btn-lg" href="#contact" data-design="custom" data-plan="starter">
          Start a custom design
        </a>
      </PageHero>

      <section className="sec themes-sec" id="themes" aria-labelledby="themes-title">
        <div className="wrap">
          <h2 id="themes-title" className="sr-only">All {designs.length} themes</h2>
          <PreviewForm />
          <div className="dgrid">
            {designs.map((d, i) => (
              <DesignCard key={d.slug} design={d} index={i} />
            ))}
            <CustomDesignCard />
          </div>
          <p className="fine" data-reveal>
            The business details and photos in the previews are samples. Your website uses your own brand, words and photos.
          </p>
        </div>
      </section>

      <Faq items={faqs} title="Questions about themes & custom design" id="design-faq" />
      <RelatedLinks
        title="Learn more"
        groups={[
          { heading: "Services", items: ["website-design", "web-development", "landing-page-design"].map(serviceLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Popular industries", items: ["restaurants", "home-services", "salons"].map(industryLink).filter((x): x is NonNullable<typeof x> => !!x) },
        ]}
      />
      <ContactSection title={<>Found a theme you love, or have your own idea? <span className="grad">Let&apos;s build it.</span></>} />
    </>
  );
}
