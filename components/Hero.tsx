import Link from "next/link";
import { Icon } from "./Icon";
import HeroCollage from "./HeroCollage";
import { d } from "@/lib/ui";
import { site } from "@/lib/site";
import { designs } from "@/lib/designs";

export default function Hero() {
  return (
    <section className="hero7" aria-labelledby="hero-title">
      <div className="h7-bg" aria-hidden="true">
        <i className="h7-glow g1" />
        <i className="h7-glow g2" />
        <i className="h7-grid" />
      </div>

      <div className="wrap h7-in">
        <div className="h7-copy">
          <p className="pill" data-enter>
            <span className="ping" /> Web design &amp; development studio · Serving US businesses
          </p>

          <h1 id="hero-title" data-enter style={d(0.08)}>
            Professional websites for startups &amp; small businesses.{" "}
            <span className="grad">Just ${site.startingPrice}.</span>
          </h1>

          <p className="hero-sub" data-enter style={d(0.16)}>
            Agencies quote thousands. DIY builders cost you weekends. WebWorry designs and builds a fast, mobile-first,
            SEO-ready website for a <b>fixed ${site.startingPrice}</b>, typically live in {site.turnaround}, and it&apos;s
            yours to keep.
          </p>

          <div className="hero-cta" data-enter style={d(0.24)}>
            <Link className="btn btn-lime btn-lg" href="#builder">
              Price my website <Icon name="arrow-up-right" size={18} />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="/designs">
              See {designs.length} themes
            </Link>
          </div>

          <ul className="ticks" data-enter style={d(0.32)}>
            <li><Icon name="check" size={15} /> Fixed price in USD</li>
            <li><Icon name="check" size={15} /> You own everything</li>
            <li><Icon name="check" size={15} /> Reply within {site.replyTime}</li>
          </ul>
        </div>

        <div className="h7-visual hc-visual">
          <HeroCollage />
        </div>
      </div>

      <a className="h7-scroll" href="#compare" aria-label="Scroll to see how WebWorry compares">
        <span />
      </a>
    </section>
  );
}
