import Link from "next/link";
import HeroName from "./HeroName";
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
            <small>from</small> <b>${site.startingPrice}</b>
          </PriceTag>
        </h1>
        <p className="hero-sub">
          We design it, build it and launch it, typically in <span className="nowrap">{site.turnaround}</span>. You see
          one fixed price in writing before you pay, and the website is yours to keep.
        </p>
        <div className="hero-act">
          <HeroName />
          <p className="hero-alt">
            Free, no email needed. Or <Link href="#builder">price it first</Link> or <Link href="/designs">browse {designs.length} themes</Link>.
          </p>
        </div>
      </div>
      <ThemeShelf />
    </section>
  );
}
