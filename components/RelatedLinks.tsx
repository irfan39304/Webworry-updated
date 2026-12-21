import Link from "next/link";
import { Icon } from "./Icon";
import { d } from "@/lib/ui";
import type { LinkGroup } from "@/lib/links";

/** Contextual internal links: keeps visitors moving and passes authority between related pages. */
export default function RelatedLinks({ groups, title = "Keep exploring" }: { groups: LinkGroup[]; title?: string }) {
  if (!groups.length) return null;
  return (
    <section className="sec related" aria-labelledby="related-h">
      <div className="wrap">
        <h2 id="related-h" className="related-title">
          {title}
        </h2>
        <div className="related-groups">
          {groups.map((g) => (
            <div key={g.heading} className="rgroup" data-reveal>
              <h3>{g.heading}</h3>
              <ul>
                {g.items.map((it, i) => (
                  <li key={it.href} style={d(i * 0.05)}>
                    <Link href={it.href}>
                      <span>
                        <b>{it.title}</b>
                        {it.text && <small>{it.text.length > 96 ? `${it.text.slice(0, 94)}…` : it.text}</small>}
                      </span>
                      <Icon name="arrow-up-right" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
