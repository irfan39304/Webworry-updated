"use client";

import type { ReactNode } from "react";
import { whatsappUrl } from "@/data/site";

export type QuoteRequest = { package?: string; note?: string };
export const QUOTE_EVENT = "webworry:quote";

type QuoteLinkProps = QuoteRequest & {
  children: ReactNode;
  className?: string;
};

/** Goes to the quote form on the same page, filling in what we already know. */
export function QuoteLink({
  children,
  className = "btn",
  package: packageName,
  note,
}: QuoteLinkProps) {
  const prefill = () => {
    if (!packageName && !note) return;
    window.dispatchEvent(
      new CustomEvent<QuoteRequest>(QUOTE_EVENT, {
        detail: { package: packageName, note },
      }),
    );
  };
  return (
    <a className={className} href="#contact" onClick={prefill}>
      {children}
    </a>
  );
}

export function WhatsAppLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
