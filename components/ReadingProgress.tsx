"use client";

import { useEffect, useRef } from "react";

/** Thin progress bar for articles, plus highlighting of the section currently being read in the table of contents. */
export default function ReadingProgress({ target = ".prose" }: { target?: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = document.querySelector<HTMLElement>(target);
    if (!body) return;
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a"));
    const sections = Array.from(body.querySelectorAll<HTMLElement>("section[id]"));

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = body.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
      bar.current?.style.setProperty("--p", String(p));
      let current = sections[0]?.id;
      for (const s of sections) if (s.getBoundingClientRect().top < window.innerHeight * 0.3) current = s.id;
      for (const a of links) a.classList.toggle("is-active", a.hash === `#${current}`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target]);

  return <div ref={bar} className="read-progress" aria-hidden="true" />;
}
