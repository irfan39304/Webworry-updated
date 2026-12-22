"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { WhatsAppIcon } from "./Icon";
import { useQuote } from "@/lib/quote";
import { whatsappLink } from "@/lib/site";

export type ShowcaseItem = {
  slug: string;
  name: string;
  category: string;
  desktop: ReactNode;
  phone: ReactNode;
};

/**
 * Live theme showcase: pick an industry on the left and the website (desktop + phone) swaps in on the right.
 * It auto-plays through every theme (the progress bar IS the timer), but only while it's on screen. It pauses on
 * hover/focus and stops for good once the visitor picks a theme, types their name or picks a colour. Previews are built the first time they're shown.
 */
export default function ThemeShowcase({ items, total }: { items: ShowcaseItem[]; total: number }) {
  const { business, color } = useQuote();
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);
  // Once they make it their own, the theme they are looking at must not change by itself.
  const auto = !touched && !business?.trim() && !color;

  const show = (i: number) => {
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
    setActive(i);
  };
  const pick = (i: number) => {
    setTouched(true);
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
            <span className="ts-meta">
              <b>{it.category}</b>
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
            <div className="ts-actions">
              <a className="btn btn-lime btn-lg" href="#contact" data-design={it.slug} data-plan="starter" tabIndex={i === active ? 0 : -1}>
                I want this one
              </a>
              <a className="btn btn-wa btn-lg" href={whatsappLink()} data-design={it.slug} target="_blank" rel="noopener noreferrer" tabIndex={i === active ? 0 : -1}>
                <WhatsAppIcon size={18} /> Ask on WhatsApp
              </a>
              <Link className="ts-open" href={`/designs/${it.slug}`} tabIndex={i === active ? 0 : -1}>
                Open the full page
              </Link>
              <Link className="ts-open" href="/designs" tabIndex={i === active ? 0 : -1}>
                See all {total} themes
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
