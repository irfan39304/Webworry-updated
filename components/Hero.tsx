import { WhatsAppIcon } from "./Icon";
import DesignPreview, { BrowserFrame, PhoneFrame } from "./DesignPreview";
import ThemeShowcase from "./ThemeShowcase";
import { designs } from "@/lib/designs";
import { site, whatsappLink } from "@/lib/site";

/** The themes people can try straight away, each made for one of the main kinds of client. */
const tried: [slug: string, label: string][] = [
  ["savor", "Restaurant"],
  ["shoply", "Online store"],
  ["carewell", "Clinic"],
  ["brightside", "Law or accounting"],
  ["launchpad", "Startup"],
  ["fixit-pro", "Home services"],
];

/** Live previews for the theme picker (home hero and the $100 page). */
export function themeItems() {
  return tried.flatMap(([slug, label], i) => {
    const ds = designs.find((d) => d.slug === slug);
    if (!ds) return [];
    return {
      slug,
      name: ds.name,
      label,
      tint: ds.palette.ac,
      desktop: <BrowserFrame><DesignPreview design={ds} /></BrowserFrame>,
      phone: <PhoneFrame><DesignPreview design={ds} mobile eager={i === 0} /></PhoneFrame>,
    };
  });
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-top">
          <h1 id="hero-title">Professional websites for startups and small businesses</h1>
          <div className="hero-side">
            <p>
              We design, build and launch your website, usually in {site.turnaround}. You agree one fixed price in writing first,
              from ${site.startingPrice}, and the site is yours to keep.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary btn-lg" href="#contact">Get a free quote</a>
              <a className="btn btn-ghost btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={20} /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
        <ThemeShowcase items={themeItems()} total={designs.length} />
      </div>
    </section>
  );
}
