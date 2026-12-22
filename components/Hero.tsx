import { WhatsAppIcon } from "./Icon";
import HeroName from "./HeroName";
import PriceTag from "./PriceTag";
import ThemeShelf from "./ThemeShelf";
import { site, whatsappLink } from "@/lib/site";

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
          No website yet? We design, build and launch your first one, typically in{" "}
          <span className="nowrap">{site.turnaround}</span>. You see one fixed price in writing before you pay, and the
          website is yours to keep.
        </p>
        <div className="hero-act">
          <HeroName />
          <p className="hero-alt">
            Free, no email needed. Rather talk? <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17} /> Message us on WhatsApp</a>
          </p>
        </div>
      </div>
      <ThemeShelf />
    </section>
  );
}
