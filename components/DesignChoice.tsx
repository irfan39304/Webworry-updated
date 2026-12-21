import Image from "next/image";
import { Icon } from "./Icon";
import { d as delay } from "@/lib/ui";
import { designs, themePhotos } from "@/lib/designs";
import { photoAlt } from "@/lib/photos";

const themePoints = ["Your logo, colors, words and photos", "Any theme, any industry, mix and match sections", "Fastest route: live in about 5–7 days"];
const customPoints = ["Designed from scratch around your brand", "Send sites you like, a Pinterest board or a sketch", "Unlimited direction: layout, style and features"];

/** The two ways to start: a ready-made theme or a fully custom design. Both start at $100. */
export function DesignPaths({ id = "two-ways" }: { id?: string }) {
  const stack = designs.slice(0, 3);
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head center" data-reveal>
          <span className="eyebrow">Your website, your way</span>
          <h2 id={`${id}-title`}>
            Pick a theme or go <span className="grad">fully custom.</span>
          </h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Our themes are a shortcut, not a box. Start from one you love, or bring your own idea and we&apos;ll design it from
            scratch. Either way you get a fixed price before we start.
          </p>
        </div>

        <div className="paths">
          <article className="path" data-reveal>
            <div className="path-art path-stack" aria-hidden="true">
              {stack.map((ds, i) => (
                <span key={ds.slug} style={{ "--i": i } as React.CSSProperties}>
                  <Image src={themePhotos(ds.slug)[0]} alt="" fill sizes="260px" />
                  <b>{ds.name}</b>
                </span>
              ))}
            </div>
            <span className="path-tag">Option 1 · Fastest</span>
            <h3>Start from a premium theme</h3>
            <p>Choose any of our {designs.length} themes and we tailor it completely to your business. Nobody will know it started as a theme.</p>
            <ul className="path-pts">
              {themePoints.map((t) => (
                <li key={t}><span className="tick"><Icon name="check" size={13} /></span> {t}</li>
              ))}
            </ul>
            <div className="path-foot">
              <span className="path-price"><small>from</small> $100</span>
              <a className="btn btn-ghost" href="#themes">Browse themes <Icon name="arrow-up-right" size={16} /></a>
            </div>
          </article>

          <article className="path path-custom" data-reveal style={delay(0.1)}>
            <div className="path-art" aria-hidden="true">
              <Image src="/images/site/story-sketch.webp" alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
              <span className="path-badge"><Icon name="sparkles" size={14} /> Made only for you</span>
            </div>
            <span className="path-tag">Option 2 · Total freedom</span>
            <h3>Get a fully custom design</h3>
            <p>Not seeing your style? Tell us what you have in mind and we design an original website around your brand, with no template limits.</p>
            <ul className="path-pts">
              {customPoints.map((t) => (
                <li key={t}><span className="tick"><Icon name="check" size={13} /></span> {t}</li>
              ))}
            </ul>
            <div className="path-foot">
              <span className="path-price"><small>also from</small> $100</span>
              <a className="btn btn-lime" href="#contact" data-design="custom" data-plan="starter">
                Start a custom design <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** Last tile in the theme grid: invites a custom design. */
export function CustomDesignCard() {
  return (
    <article className="dcard dcard-custom" data-reveal>
      <a href="#contact" data-design="custom" data-plan="starter" className="dcard-media" aria-label="Start a custom website design">
        <span className="cc-art">
          <Image src="/images/site/story-sketch.webp" alt={photoAlt("site/story-sketch")} fill sizes="(max-width: 900px) 92vw, 440px" />
          <span className="cc-plus"><Icon name="sparkles" size={26} /></span>
        </span>
      </a>
      <div className="dcard-body">
        <div className="dcard-head">
          <h3>Your idea here</h3>
          <span className="dcard-cat">Custom design</span>
        </div>
        <p>Don&apos;t see your style? We&apos;ll design something original, just for your business.</p>
        <div className="mood">
          <span>Original</span>
          <span>Any style</span>
          <span>From $100</span>
        </div>
        <div className="dcard-actions">
          <a className="btn btn-lime" href="#contact" data-design="custom" data-plan="starter">
            Start a custom design
          </a>
        </div>
      </div>
    </article>
  );
}
