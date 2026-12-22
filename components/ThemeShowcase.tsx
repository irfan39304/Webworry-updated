"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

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
 * It auto-plays through every theme (the progress bar IS the timer), but only while it's on screen. It pauses on
 * hover/focus and stops for good once the visitor picks a theme. Previews are built the first time they're shown.
 */
export default function ThemeShowcase({ items }: { items: ShowcaseItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [auto, setAuto] = useState(true);

  const show = (i: number) => {
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
    setActive(i);
  };
  const pick = (i: number) => {
    setAuto(false);
    show(i);
  };

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const n = items.length;
    const to = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to);
    tabs.current[to]?.focus();
  };

  return (
    <div
      ref={root}
      className={`ts${paused || !visible ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ts-list" role="tablist" aria-label="Website themes by industry" onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`ts-tab-${it.slug}`}
            aria-controls={`ts-panel-${it.slug}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={`ts-tab${i === active ? " is-active" : ""}`}
            onClick={() => pick(i)}
          >
            <span className="ts-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="ts-meta">
              <b>{it.category}</b>
              <small>{it.tagline}</small>
            </span>
            {i === active && <i className={`ts-bar${auto ? "" : " is-still"}`} onAnimationEnd={() => auto && show((active + 1) % items.length)} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="ts-stage">
        {items.map((it, i) => (
          <div
            key={it.slug}
            id={`ts-panel-${it.slug}`}
            aria-labelledby={`ts-tab-${it.slug}`}
            className={`ts-slide${i === active ? " is-active" : ""}`}
            aria-hidden={i !== active}
            role="tabpanel"
          >
            {seen.includes(i) && (
              <>
                <div className="ts-desktop">{it.desktop}</div>
                <div className="ts-phone">{it.phone}</div>
              </>
            )}
            <Link className="ts-open" href={`/designs/${it.slug}`} tabIndex={i === active ? 0 : -1}>
              Open {it.name} full preview &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
