import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import DesignPreview, { BrowserFrame, PhoneFrame } from "@/components/DesignPreview";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import PreviewForm from "@/components/PreviewForm";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { designs, getDesign, themeExtras } from "@/lib/designs";
import { designGuides } from "@/lib/designGuides";
import { relatedForDesign } from "@/lib/links";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { d as delay } from "@/lib/ui";

type Params = { slug: string };

/** Each theme page targets "<industry> website template"; the industry pages target "<industry> website design". */
const TEMPLATE_KW: Record<string, string> = {
  savor: "Restaurant Website Template",
  "luxe-cuts": "Salon & Barber Website Template",
  "fixit-pro": "Plumber & Contractor Website Template",
  "haven-realty": "Real Estate Website Template",
  "pulse-fitness": "Gym & Fitness Website Template",
  carewell: "Dental & Clinic Website Template",
  "lens-and-light": "Photography Website Template",
  shoply: "Online Store Website Template",
  launchpad: "Startup Landing Page Template",
  brightside: "Law Firm & Accountant Website Template",
  greenleaf: "Landscaping Website Template",
  "studio-nine": "Creative Agency Website Template",
};
const tplOf = (slug: string, category: string) => TEMPLATE_KW[slug] ?? `${category} Website Template`;
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => designs.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const ds = getDesign(slug);
  if (!ds) return {};
  const tpl = tplOf(ds.slug, ds.category);
  return pageMeta({
    title: `${ds.name}: ${tpl}, Live Preview`,
    description: `${ds.tagline} Scroll a live preview of the ${ds.name} ${tpl.toLowerCase()}, then we set it up with your logo, photos and words, from $100.`,
    path: `/designs/${ds.slug}`,
    keywords: [tpl.toLowerCase(), `${ds.category.toLowerCase()} website theme`, "customized website template"],
  });
}

export default async function DesignPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ds = getDesign(slug);
  if (!ds) notFound();

  const faqs = [
    { q: `Can I customize the ${ds.name} design?`, a: "Yes. We adapt colors, fonts, imagery and wording to your brand, so the finished website is unique to your business." },
    { q: `Is the ${ds.name} design included in the $100 package?`, a: `Yes. You can choose it for the Starter package (up to 5 pages). ${ds.name} works best for: ${ds.bestFor}` },
    ...(designGuides[ds.slug] ? [designGuides[ds.slug].faq] : []),
    { q: "What if I want something different?", a: "Mix it with sections from other themes, or ask for a fully custom design made from scratch. A custom Starter website also starts at $100, and bigger custom projects get a fixed quote first." },
  ];

  const g = designGuides[ds.slug];
  const tpl = tplOf(ds.slug, ds.category);
  const x = themeExtras[ds.slug];
  // Section-by-section walkthrough, generated from what this theme actually shows.
  const walk: [string, string][] = [
    ...(x?.topbar ? [["Top bar", x.topbar.join(" · ")] as [string, string]] : []),
    ["Hero", `"${ds.headline}" with "${ds.cta}" and "${ds.cta2}" buttons`],
    ...(x?.note ? [["Quick note", `"${x.note}"`] as [string, string]] : []),
    ...(x?.badges ? [["Trust badges", x.badges.map((b) => b.t).join(" · ")] as [string, string]] : []),
    ...(x?.search ? [["Search bar", x.search.map(([l]) => l).join(" · ")] as [string, string]] : []),
    ...(x?.booking ? [["Quick booking bar", `"${x.booking}"`] as [string, string]] : []),
    ...(x ? [["Feature strip", x.features.map((f) => f.t).join(" · ")] as [string, string]] : []),
    ["Photo cards", ds.cards.map((c) => c.t).join(" · ")],
    ["About", `"${ds.about.t}" with mission, expertise and values tabs`],
    ...(x ? [["Stats row", x.stats.map(([v, l]) => `${v} ${l.toLowerCase()}`).join(" · ")] as [string, string]] : []),
    ["Gallery", ds.gallery.join(" · ")],
    ...(x ? [["Reviews", "Space for your real reviews, quotes and job photos"] as [string, string]] : []),
    ["Call-to-action band", `"${ds.band}"`],
    ...(x ? [["Contact bar", x.info.map(([, l]) => l).join(" · ")] as [string, string]] : []),
  ];

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${ds.name} ${tpl.toLowerCase()}`,
            description: ds.tagline,
            provider: { "@id": `${site.url}/#organization` },
            url: `${site.url}/designs/${ds.slug}`,
            offers: { "@type": "Offer", price: String(site.startingPrice), priceCurrency: "USD", url: `${site.url}/pricing` },
          },
        ]}
      />
      <PageHero
        crumbs={[{ name: "Themes", href: "/designs" }, { name: ds.name, href: `/designs/${ds.slug}` }]}
        eyebrow={ds.category}
        title={
          <>
            {ds.name}, a <span className="grad">{tpl.toLowerCase()}</span> we set up for you
          </>
        }
        sub={`${ds.tagline} Scroll the preview below to see every section. Pick it and we swap in your logo, photos, colors and words, from $100. Or use it as a starting point for something fully custom.`}
      >
        <a className="btn btn-lime btn-lg shine" href="#contact" data-design={ds.slug} data-plan="starter">
          Choose this theme <Icon name="arrow-up-right" size={18} />
        </a>
        <Link className="btn btn-ghost btn-lg" href="/designs">
          All themes
        </Link>
      </PageHero>

      <section className="sec demo" aria-label={`${ds.name} design preview`}>
        <div className="wrap">
          <PreviewForm />
        </div>
        <div className="wrap demo-grid">
          <div className="demo-desktop" data-reveal>
            <BrowserFrame url="yourbusiness.com" scroll>
              <DesignPreview design={ds} full eager />
            </BrowserFrame>
            <p className="fine">Scroll inside the preview. The business details and photos are samples; your site uses your own.</p>
          </div>
          <div className="demo-phone" data-reveal style={delay(0.12)}>
            <PhoneFrame>
              <DesignPreview design={ds} mobile eager />
            </PhoneFrame>
            <p className="fine">Mobile view</p>
          </div>
        </div>
      </section>

      <section className="sec sec-alt" aria-labelledby="details-title">
        <div className="wrap detail-grid">
          <div data-reveal>
            <span className="eyebrow">What&apos;s included</span>
            <h2 id="details-title">Inside the {ds.name} template.</h2>
            <p className="lead">
              <b>Best for:</b> {ds.bestFor}
            </p>
            <ul className="checks">
              {ds.features.map((f) => (
                <li key={f}>
                  <span className="tick"><Icon name="check" size={16} /></span> {f}
                </li>
              ))}
            </ul>
          </div>
          <aside className="spec card" data-reveal style={delay(0.1)}>
            <h3>Design details</h3>
            <dl>
              <dt>Style</dt>
              <dd>{ds.mood.join(" · ")}</dd>
              <dt>Typical pages</dt>
              <dd>{ds.pages.join(", ")}</dd>
              <dt>Color palette</dt>
              <dd className="swatches">
                {[ds.palette.bg, ds.palette.ink, ds.palette.ac, ds.palette.ac2, ds.palette.soft].map((c) => (
                  <i key={c} style={{ background: c }} title={c} />
                ))}
              </dd>
              <dt>Starting price</dt>
              <dd><b>$100</b> (Starter, up to 5 pages)</dd>
            </dl>
            <a className="btn btn-ghost spec-custom" href="#contact" data-design="custom" data-plan="starter">
              Prefer something original? Go custom <Icon name="sparkles" size={16} />
            </a>
            <Link className="more" href={`/websites-for/${ds.industry}`}>
              {ds.category} website design guide <Icon name="arrow-up-right" size={15} />
            </Link>
          </aside>
        </div>
      </section>

      {g && (
        <section className="sec" aria-labelledby="why-theme-title">
          <div className="wrap guide-grid">
            <div data-reveal>
              <span className="eyebrow">Why it works</span>
              <h2 id="why-theme-title">Why this layout works.</h2>
              {g.why.map((p) => (
                <p className="lead" key={p}>{p}</p>
              ))}
              <h3 className="guide-h3">Tips to get more inquiries</h3>
              <ul className="checks">
                {g.tips.map((t) => (
                  <li key={t}>
                    <span className="tick"><Icon name="check" size={16} /></span> {t}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="card walk" data-reveal style={delay(0.1)}>
              <h3>What&apos;s on the homepage</h3>
              <ol>
                {walk.map(([k, v]) => (
                  <li key={k}>
                    <b>{k}</b>
                    <span>{v}</span>
                  </li>
                ))}
              </ol>
              <p className="fine">Sample content shown in the preview is replaced with your own business details.</p>
            </aside>
          </div>
        </section>
      )}

      <Faq items={faqs} title={`${ds.name} theme FAQs`} id="faq" />
      <RelatedLinks groups={relatedForDesign(ds.slug, ds.industry)} />
      <ContactSection title={<>Get the {ds.name} design for <span className="grad">your business.</span></>} />
    </>
  );
}
