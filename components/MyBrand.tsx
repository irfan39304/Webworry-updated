"use client";

import { useQuote } from "@/lib/quote";

/** The visitor's business name inside a theme preview, or the theme's sample brand until they type one. */
export function MyBrand({ fallback }: { fallback: string }) {
  const { business } = useQuote();
  return <span className="tp-name">{business?.trim() || fallback}</span>;
}

/** The small line above a theme's headline. */
export function MyLine({ fallback }: { fallback: string }) {
  const { business } = useQuote();
  return <>{business?.trim() ? `Welcome to ${business.trim()}` : fallback}</>;
}
