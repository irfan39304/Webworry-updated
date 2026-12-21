"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Drag (or use arrow keys) to reveal "before" over "after". Nudges itself once when scrolled into view to show it's interactive. */
export default function BaSlider({ before, after }: { before: ReactNode; after: ReactNode }) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const frames: [number, number][] = [[400, 72], [1100, 28], [1800, 50]];
        timers = frames.map(([t, v]) => window.setTimeout(() => setPos((p) => (touched ? p : v)), t));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [touched]);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      className={`ba${touched ? " is-touched" : ""}`}
      style={{ "--pos": `${pos}%` } as React.CSSProperties}
      onPointerDown={(e) => {
        setTouched(true);
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === "touch") move(e.clientX);
      }}
    >
      <div className="ba-after">{after}</div>
      <div className="ba-before" aria-hidden="true">{before}</div>
      <span className="ba-label ba-l1">Before</span>
      <span className="ba-label ba-l2">After, with WebWorry</span>
      <div className="ba-handle" aria-hidden="true">
        <span>‹ ›</span>
      </div>
      <input
        className="ba-range"
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        aria-label="Compare the old website with the WebWorry website"
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
      />
    </div>
  );
}
