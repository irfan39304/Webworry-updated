import { useId } from "react";

/**
 * WebWorry's signature visual: the ribbon "W" from the logo, rising into an up-right arrow (growth).
 * Decorative only. Draws itself in with CSS (see .wribbon in brand.css), and stays still for reduced-motion users.
 */
export default function BrandRibbon({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`wribbon ${className}`} viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`rg-${id}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="0.45" stopColor="#2f7bff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path className="rb-line" d="M8 24 C18 24 24 86 36 86 S50 44 57 44 S66 86 77 86 S93 34 103 17" stroke={`url(#rg-${id})`} pathLength={1} />
      <path className="rb-head" d="M90 14 L112 6 L106 28 Z" fill="#8b5cf6" />
    </svg>
  );
}
