import Link from "next/link";
import DesignPreview, { BrowserFrame } from "./DesignPreview";
import { Icon } from "./Icon";
import { d as delay } from "@/lib/ui";
import type { Design } from "@/lib/designs";

export default function DesignCard({ design, index = 0, contactHref = "#contact" }: { design: Design; index?: number; contactHref?: string }) {
  return (
    <article className="dcard" data-tilt="5" data-reveal style={delay((index % 3) * 0.08)}>
      <Link href={`/designs/${design.slug}`} className="dcard-media" aria-label={`Preview the ${design.name} theme`}>
        <BrowserFrame>
          <DesignPreview design={design} />
        </BrowserFrame>
        <span className="dcard-hover">
          View full theme <Icon name="arrow-up-right" size={16} />
        </span>
      </Link>
      <div className="dcard-body">
        <div className="dcard-head">
          <h3>{design.name}</h3>
          <span className="dcard-cat">{design.category}</span>
        </div>
        <p>{design.tagline}</p>
        <div className="mood">
          {design.mood.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <div className="dcard-actions">
          <Link className="btn btn-ghost" href={`/designs/${design.slug}`} aria-label={`Preview the ${design.name} theme`}>
            Preview
          </Link>
          <a className="btn btn-lime" href={contactHref} data-design={design.slug} data-plan="starter" aria-label={`Choose the ${design.name} theme`}>
            Choose this theme
          </a>
        </div>
      </div>
    </article>
  );
}
