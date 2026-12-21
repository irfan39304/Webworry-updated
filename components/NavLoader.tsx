"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandRibbon from "./BrandRibbon";

/**
 * Site-wide navigation loader: the WebWorry ribbon "W" draws itself over the word "Loading".
 * Shows the instant a visitor clicks an internal link (or uses back/forward) and hides when the new page is in.
 */
export default function NavLoader() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const shownAt = useRef(0);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    shownAt.current = Date.now();
    setActive(true);
    if (safety.current) clearTimeout(safety.current);
    // Never get stuck: give up after 10s (slow network, same-page query links, etc.)
    safety.current = setTimeout(() => setActive(false), 10000);
  };

  // Hide once the route has changed (keep it visible at least ~350ms so it never flickers).
  useEffect(() => {
    if (!active) return;
    const wait = Math.max(0, 350 - (Date.now() - shownAt.current));
    hideTimer.current = setTimeout(() => {
      setActive(false);
      if (safety.current) clearTimeout(safety.current);
    }, wait);
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      // Same page (hash jump or identical path): nothing to load.
      if (url.pathname === window.location.pathname) return;
      show();
    };
    const onPop = () => show();
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return (
    <div className={`nl${active ? " is-on" : ""}`} role="status" aria-live="polite" aria-hidden={!active}>
      <div className="nl-box">
        <BrandRibbon className="nl-ribbon" />
        <p className="nl-text">Loading</p>
      </div>
    </div>
  );
}
