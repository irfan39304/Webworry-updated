"use client";

import { useEffect } from "react";
import { getBrandColor } from "@/lib/brandColors";
import { useQuote } from "@/lib/quote";

/** Puts the visitor's colour on <html>, where every theme preview on the page picks it up (components/DesignPreview.tsx). */
export default function PreviewSync() {
  const { business, color } = useQuote();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("has-brand", !!business?.trim());
    const c = getBrandColor(color);
    const vars = { "--my-ac": c?.hex, "--my-acx": c?.ink, "--my-ac-l": c?.onDark, "--my-ac-d": c?.onLight };
    for (const [k, v] of Object.entries(vars)) {
      if (v) root.style.setProperty(k, v);
      else root.style.removeProperty(k);
    }
  }, [business, color]);

  return null;
}
