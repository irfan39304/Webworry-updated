"use client";

import { useQuote } from "@/lib/quote";

export default function PreviewTitle() {
  const name = useQuote().business?.trim();
  return (
    <h2 id="preview-title">
      {name ? <>Here&apos;s <span className="pv-you">{name}</span> online.</> : "See your website before you pay."}
    </h2>
  );
}
