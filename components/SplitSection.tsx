import type { ReactNode } from "react";
import Image from "next/image";
import { Icon } from "./Icon";
import { photo as photoUrl, photoAlt } from "@/lib/photos";

/** Text on one side, a real photo on the other. Alternate `flip` down a page. */
export default function SplitSection({
  kind,
  eyebrow,
  title,
  children,
  points,
  badge,
  flip,
  tone,
  photo,
}: {
  /** industry slug: its hero photo is used when no `photo` is given */
  kind: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  points?: string[];
  badge?: string;
  flip?: boolean;
  tone?: "light" | "color" | "sun";
  /** photo key under public/images, e.g. "site/story-phone" */
  photo?: string;
}) {
  const key = photo ?? `${kind}/hero`;
  const src = photoUrl(key) ?? photoUrl("site/story-design");
  return (
    <section className={`sec split-sec${tone === "light" ? " sec-alt" : tone === "color" ? " sec-color" : tone === "sun" ? " sec-sun" : ""}`}>
      <div className={`wrap split${flip ? " flip" : ""}`}>
        <div className="split-copy" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <div className="sp-text">{children}</div>
          {points && (
            <ul className="split-pts">
              {points.map((p) => (
                <li key={p}>
                  <span className="tick"><Icon name="check" size={15} /></span> {p}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="split-vis" data-reveal>
          <div className="stage is-photo sp-photo">
            {badge && <span className="stage-badge">{badge}</span>}
            {src && <Image src={src} alt={photoAlt(key.replace(/\/hero$/, ""), "")} fill sizes="(max-width: 900px) 100vw, 560px" />}
          </div>
        </div>
      </div>
    </section>
  );
}
