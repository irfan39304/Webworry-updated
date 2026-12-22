"use client";

import { useEffect } from "react";
import { saveQuote, type QuoteHint } from "@/lib/quote";
import { track } from "@/lib/track";

/**
 * One listener for the whole site:
 *  - buttons with data-plan / data-design / data-brief pre-fill the quote form, on this page or the next one
 *  - WhatsApp and email clicks are counted in Google Analytics (if it is switched on)
 */
export default function ClickSignals() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("a, button");
      if (!el) return;
      const { plan, design, brief } = el.dataset;
      if (plan || design || brief) {
        const hint: QuoteHint = {};
        if (plan) hint.plan = plan;
        if (design) hint.design = design;
        if (brief) hint.brief = brief;
        saveQuote(hint);
      }
      const href = el.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page: window.location.pathname });
      else if (href.startsWith("mailto:")) track("email_click", { page: window.location.pathname });
    };
    // Capture phase, so the choice is saved before the link navigates.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
