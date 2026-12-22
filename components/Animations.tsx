"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One tiny client component powers every animation on the site:
 *  - scroll reveals   ([data-reveal])
 *  - count-up numbers ([data-count])
 *  - cursor spotlight ([data-spot])
 * Everything else (marquee, floating shapes, rotator, gradients) is pure CSS,
 * so pages stay server-rendered, fast and fully crawlable.
 */
export default function Animations() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

    const format = (el: HTMLElement, n: number) =>
      `${el.dataset.prefix ?? ""}${Math.round(n)}${el.dataset.suffix ?? ""}`;

    const runCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      if (reduce) {
        el.textContent = format(el, target);
        return;
      }
      const duration = 1400;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = format(el, target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    let io: IntersectionObserver | undefined;

    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
      counters.forEach((el) => (el.textContent = format(el, Number(el.dataset.count))));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            el.classList.add("is-in");
            if (el.dataset.count) runCount(el);
            io?.unobserve(el);
          }
        },
        // Start just before an element scrolls in, and treat everything above the screen as seen,
        // so fast scrolling or jumping to a section never shows a blank block.
        { threshold: 0, rootMargin: "10000px 0px 12% 0px" },
      );
      reveals.forEach((el) => io!.observe(el));
      counters.forEach((el) => {
        el.textContent = format(el, 0);
        io!.observe(el);
      });
    }

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-spot], .card, .trust-item, .step, .price-card");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    // 3D tilt: [data-tilt] cards rotate toward the pointer; [data-tilt3d] only sets --rx/--ry for CSS 3D scenes.
    let tiltEl: HTMLElement | null = null;
    const resetTilt = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.setProperty("--rx", "0");
      el.style.setProperty("--ry", "0");
    };
    const onTilt = (e: PointerEvent) => {
      if (reduce || e.pointerType === "touch") return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-tilt],[data-tilt3d]") ?? null;
      if (el !== tiltEl) {
        resetTilt(tiltEl);
        tiltEl = el;
      }
      if (!el) return;
      const max = Number(el.dataset.tilt ?? el.dataset.tilt3d) || 6;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", (px * 2 * max).toFixed(2));
      el.style.setProperty("--rx", (-py * 2 * max).toFixed(2));
    };
    const onLeaveDoc = () => {
      resetTilt(tiltEl);
      tiltEl = null;
    };
    document.addEventListener("pointermove", onTilt, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveDoc);

    return () => {
      io?.disconnect();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointermove", onTilt);
      document.documentElement.removeEventListener("pointerleave", onLeaveDoc);
    };
  }, [pathname]);

  return null;
}
