"use client";

import { useEffect } from "react";
import { getBrandColor } from "@/lib/brandColors";
import { enquiryText } from "@/lib/enquiry";
import { planLabels } from "@/lib/packages";
import { readQuote, saveQuote, type QuoteHint } from "@/lib/quote";
import { whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

/**
 * One listener for the whole site:
 *  - buttons with data-plan / data-design / data-brief pre-fill the quote form, on this page or the next one
 *  - plain WhatsApp links open with the visitor's own choices already written in the message
 *  - WhatsApp and email clicks are counted in Google Analytics (if it is switched on)
 */
const PLAIN_WHATSAPP = whatsappLink();
const nameOf = (slug: string) => slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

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
      if (href === PLAIN_WHATSAPP || el.dataset.wa) {
        el.dataset.wa = "1"; // the address changes below, so remember that this was a plain link
        const q = readQuote();
        const picked = q.business?.trim() || q.plan || q.design || q.color;
        const text = enquiryText({
          business: q.business?.trim(),
          plan: q.plan && planLabels[q.plan],
          design: q.design && nameOf(q.design),
          color: getBrandColor(q.color)?.name,
        });
        (el as HTMLAnchorElement).href = picked ? whatsappLink(text) : PLAIN_WHATSAPP;
      }
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page: window.location.pathname });
      else if (href.startsWith("mailto:")) track("email_click", { page: window.location.pathname });
    };
    // Capture phase, so the choice is saved before the link navigates.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
