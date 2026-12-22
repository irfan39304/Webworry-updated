"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import PreviewForm from "./PreviewForm";

export type ShowcaseItem = { slug: string; name: string; label: string; tint: string; desktop: ReactNode; phone: ReactNode };

/**
 * Live theme picker: choose a kind of business, type a name, pick a colour, and a real theme changes to match.
 * Nothing moves until the visitor asks for it. Each preview is built the first time it is shown.
 */
export default function ThemeShowcase({ items, total }: { items: ShowcaseItem[]; total: number }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const current = items[active];

  const show = (i: number) => {
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
    setActive(i);
  };

  const onKey = (e: KeyboardEvent) => {
    const n = items.length;
    const to = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    show(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="ts" style={{ "--tint-ac": current.tint } as CSSProperties}>
      <div className="ts-side">
        <div className="ts-pick">
          <p className="ts-label" id="ts-label">What is your business?</p>
          <div className="ts-list" role="tablist" aria-labelledby="ts-label" onKeyDown={onKey}>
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
                className="ts-tab"
                onClick={() => show(i)}
              >
                {it.label}
              </button>
            ))}
          </div>
        </div>
        <PreviewForm />
        <div className="ts-actions">
          <a className="btn btn-primary" href="#contact" data-design={current.slug} data-plan="starter">Use this design</a>
          <Link className="link" href={`/designs/${current.slug}`}>Open the full page</Link>
          <Link className="link" href="/designs">See all {total} themes</Link>
        </div>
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
          </div>
        ))}
      </div>
    </div>
  );
}
