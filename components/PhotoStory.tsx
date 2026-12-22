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

/** Photo-led story: one wide picture that runs to the edge of the screen, with the sketch it started from. */
export default function PhotoStory() {
  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <div className="story-pic" data-reveal>
        <Image src="/images/site/proof.webp" alt="Small business owner preparing orders at her workshop desk" fill sizes="(max-width: 900px) 100vw, 55vw" />
        <div className="story-inset">
          <Image src="/images/site/story-sketch.webp" alt={photoAlt("site/story-sketch")} fill sizes="260px" />
        </div>
      </div>
      <div className="story-copy">
        <h2 id="story-title" data-reveal>Your business is real. Your website should feel real too.</h2>
        <p className="lead" data-reveal style={d(0.06)}>
          Cookie-cutter sites all look the same. We start with your story (your customers, your town, what makes you
          different) and design around it, so visitors see in seconds who you are and why they should pick you.
        </p>
        <ul className="story-pts" data-reveal style={d(0.12)}>
          {points.map((p) => (
            <li key={p}>
              <Icon name="check" size={20} /> {p}
            </li>
          ))}
        </ul>
        <div className="hero-cta" data-reveal style={d(0.18)}>
          <Link className="btn btn-lime btn-lg" href="#contact" data-plan="starter">
            Get my $100 website
          </Link>
        </div>
      </div>
    </section>
  );
}
