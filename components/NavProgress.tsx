"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * A thin bar at the top while another page loads. It only appears if the page takes longer than a moment,
 * never covers anything, and ignores links that stay on the same page (#contact, #builder…).
 */
export default function NavProgress() {
  const pathname = usePathname();
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    clearTimeout(timer.current);
    setOn(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a?.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      if (a.origin !== window.location.origin || a.pathname === window.location.pathname) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOn(true), 250);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div role="status" className={`np${on ? " is-on" : ""}`}>
      {on && <span className="sr-only">Loading the page</span>}
    </div>
  );
}
