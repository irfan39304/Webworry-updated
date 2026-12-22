import Link from "next/link";
import DesignPreview, { BrowserFrame } from "./DesignPreview";
import { Icon } from "./Icon";
import { d as delay } from "@/lib/ui";
import type { Design } from "@/lib/designs";

export default function DesignCard({ design, index = 0, contactHref = "#contact" }: { design: Design; index?: number; contactHref?: string }) {
  return (
    <article className="dcard" data-reveal style={delay((index % 3) * 0.08)}>
      <Link href={`/designs/${design.slug}`} className="dcard-media" aria-label={`View full theme: ${design.name}`}>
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
          <Link className="btn btn-ghost" href={`/designs/${design.slug}`} aria-label={`Preview ${design.name}`}>
            Preview
          </Link>
          <a className="btn btn-primary" href={contactHref} data-design={design.slug} data-plan="starter" aria-label={`Use this design: ${design.name}`}>
            Use this design
          </a>
        </div>
      </div>
    </article>
  );
}
