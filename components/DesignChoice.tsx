import Image from "next/image";
import { Icon } from "./Icon";
import { photoAlt } from "@/lib/photos";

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
          <a className="btn btn-primary" href="#contact" data-design="custom" data-plan="starter">
            Start a custom design
          </a>
        </div>
      </div>
    </article>
  );
}
