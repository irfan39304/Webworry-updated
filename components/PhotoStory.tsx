import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { d } from "@/lib/ui";
import { photoAlt } from "@/lib/photos";

const points = [
  "Built around your photos, products and team (or hand-picked, licensed images until you have them)",
  "Words written for your customers, and still optimized for Google",
  "One point of contact who actually understands your business",
];

/** Photo-led section that gives the home page warmth: a layered collage beside the "real business" story. */
export default function PhotoStory() {
  return (
    <section className="sec ps-sec" id="story" aria-labelledby="story-title">
      <div className="wrap ps">
        <div className="ps-collage" data-tilt3d="5" data-reveal>
          <div className="ps-img ps-a">
            <Image src="/images/site/story-design.webp" alt={photoAlt("site/story-design")} fill sizes="(max-width: 900px) 80vw, 460px" />
          </div>
          <div className="ps-img ps-b">
            <Image src="/images/site/story-sketch.webp" alt={photoAlt("site/story-sketch")} fill sizes="(max-width: 900px) 55vw, 320px" />
          </div>
          <div className="ps-img ps-c">
            <Image src="/images/site/story-phone.webp" alt={photoAlt("site/story-phone")} fill sizes="(max-width: 900px) 40vw, 230px" />
          </div>
          <ol className="ps-flow" aria-label="How your website takes shape">
            <li><b>01</b> Sketch</li>
            <li><b>02</b> Design</li>
            <li><b>03</b> Live on every phone</li>
          </ol>
          <div className="h7-chip ps-chip">
            <span className="h7-chip-ic c"><Icon name="sparkles" size={18} /></span>
            <span><b>Made for you</b><small>not a copy-paste template</small></span>
          </div>
        </div>

        <div className="ps-copy">
          <span className="eyebrow" data-reveal>Real businesses, real websites</span>
          <h2 id="story-title" data-reveal style={d(0.06)}>
            Your business is real. <span className="grad">Your website should feel real too.</span>
          </h2>
          <p className="lead" data-reveal style={d(0.12)}>
            Cookie-cutter sites all look the same. We start with your story (your customers, your town, what makes you
            different) and design around it, so visitors see in seconds who you are and why they should pick you.
          </p>
          <ul className="ps-pts" data-reveal style={d(0.18)}>
            {points.map((p) => (
              <li key={p}>
                <span className="tick"><Icon name="check" size={14} /></span> {p}
              </li>
            ))}
          </ul>
          <div className="hero-cta" data-reveal style={d(0.24)}>
            <Link className="btn btn-lime btn-lg" href="#contact" data-plan="starter">
              Get my $100 website <Icon name="arrow-up-right" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
