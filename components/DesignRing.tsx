import Link from "next/link";
import DesignPreview, { BrowserFrame, PhoneFrame } from "./DesignPreview";
import ThemeShowcase from "./ThemeShowcase";
import { Icon } from "./Icon";
import { designs } from "@/lib/designs";

/** Interactive, auto-playing theme showcase (pick an industry, watch the website and phone version swap in). */
export default function DesignRing() {
  const list = designs.slice(0, 6);
  const items = list.map((ds) => ({
    slug: ds.slug,
    name: ds.name,
    category: ds.category,
    tagline: ds.tagline,
    desktop: (
      <BrowserFrame>
        <DesignPreview design={ds} />
      </BrowserFrame>
    ),
    phone: (
      <PhoneFrame>
        <DesignPreview design={ds} mobile />
      </PhoneFrame>
    ),
  }));
  return (
    <section className="sec sec-dark ring-sec" aria-labelledby="ring-title">
      <div className="wrap">
        <div className="head center" data-reveal>
          <span className="eyebrow">Premium themes</span>
          <h2 id="ring-title">See your website before you pay.</h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Pick your industry and watch a real theme appear on desktop and phone. {designs.length} themes to start from, or a fully custom design.
          </p>
        </div>
        <ThemeShowcase items={items} />
      </div>
      <div className="center-cta">
        <Link className="btn btn-lime btn-lg" href="/designs">
          See all {designs.length} themes <Icon name="arrow-up-right" size={18} />
        </Link>
        <Link className="btn btn-ghost btn-lg" href="/designs#two-ways">
          Or go fully custom
        </Link>
      </div>
    </section>
  );
}
