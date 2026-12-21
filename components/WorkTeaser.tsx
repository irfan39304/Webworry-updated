import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { caseStudies } from "@/lib/work";
import { d } from "@/lib/ui";

/** Home-page "Our work" section. Renders nothing until a real case study exists in lib/work.ts. */
export default function WorkTeaser({ limit = 3 }: { limit?: number }) {
  if (caseStudies.length === 0) return null;
  return (
    <section className="sec sec-light" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Our work</span>
          <h2 id="work-title">
            Real businesses. <span className="grad">Real results.</span>
          </h2>
        </div>
        <WorkGrid items={caseStudies.slice(0, limit)} />
        {caseStudies.length > limit && (
          <div className="center-cta" data-reveal>
            <Link className="btn btn-ghost btn-lg" href="/work">
              See all our work <Icon name="arrow-up-right" size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function WorkGrid({ items }: { items: typeof caseStudies }) {
  return (
    <div className="work-grid">
      {items.map((c, i) => (
        <Link className="work-card" href={`/work/${c.slug}`} key={c.slug} data-reveal style={d((i % 3) * 0.08)}>
          <span className="work-img">
            <Image src={c.hero.src} alt={c.hero.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
          </span>
          <span className="work-body">
            <small>{c.industry} · {c.location}</small>
            <b>{c.client}</b>
            <span>{c.summary}</span>
            {c.results?.[0] && (
              <em>
                <strong>{c.results[0].value}</strong> {c.results[0].label}
              </em>
            )}
          </span>
        </Link>
      ))}
    </div>
  );
}
