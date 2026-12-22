import Link from "next/link";
import { Icon } from "./Icon";
import PriceTag from "./PriceTag";
import ThemeShelf from "./ThemeShelf";
import { site } from "@/lib/site";
import { designs } from "@/lib/designs";

export default function Hero() {
  return (
    <section className="hero on-blue" aria-labelledby="hero-title">
      <div className="wrap hero-in">
        <h1 id="hero-title">
          <span className="hero-line">Professional websites for startups &amp; small businesses.</span>{" "}
          <PriceTag className="hero-tag">
            <small>Just</small> <b>${site.startingPrice}</b>
          </PriceTag>
        </h1>
        <p className="hero-sub">
          We design it, build it and launch it, typically in <span className="nowrap">{site.turnaround}</span>. The price
          is fixed and the website is yours to keep.
        </p>
        <div className="hero-cta">
          <Link className="btn btn-lime btn-lg" href="#builder">
            Price my website
          </Link>
          <Link className="btn btn-ghost btn-lg" href="/designs">
            See {designs.length} themes <Icon name="arrow-up-right" size={18} />
          </Link>
        </div>
      </div>
      <ThemeShelf />
    </section>
  );
}
