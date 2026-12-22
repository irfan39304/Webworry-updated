"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Sections ([data-reveal]) fade in once as they come near the screen. Without JavaScript, everything is simply visible. */
export default function Animations() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      // Everything above the screen counts as seen, so jumping to a section never shows a blank block.
      { rootMargin: "10000px 0px 12% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
