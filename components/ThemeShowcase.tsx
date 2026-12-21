"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

export type ShowcaseItem = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  desktop: ReactNode;
  phone: ReactNode;
};

/**
 * Live theme showcase: pick an industry on the left and the website (desktop + phone) swaps in on the right.
 * It auto-plays through every theme (the progress bar IS the timer), pauses on hover/focus, and any click takes over.
 */
export default function ThemeShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setActive((i) => (i + 1) % items.length);

  return (
    <div
      className={`ts${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ts-list" role="tablist" aria-label="Website themes by industry">
        {items.map((it, i) => (
          <button
            key={it.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`ts-tab${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="ts-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="ts-meta">
              <b>{it.category}</b>
              <small>{it.tagline}</small>
            </span>
            {i === active && <i key={`${active}-${paused}`} className="ts-bar" onAnimationEnd={next} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="ts-stage">
        {items.map((it, i) => (
          <div key={it.slug} className={`ts-slide${i === active ? " is-active" : ""}`} aria-hidden={i !== active} role="tabpanel">
            <div className="ts-desktop">{it.desktop}</div>
            <div className="ts-phone">{it.phone}</div>
            <Link className="ts-open" href={`/designs/${it.slug}`} tabIndex={i === active ? 0 : -1}>
              Open {it.name} full preview &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
