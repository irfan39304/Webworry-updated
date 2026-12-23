"use client";

import type { ReactNode } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/site";
import { Icon } from "./Icon";

export type QuoteRequest = { package?: string; note?: string };
export const QUOTE_EVENT = "webworry:quote";

type QuoteLinkProps = QuoteRequest & {
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

/** Goes to the quote form on the same page, filling in what we already know. */
export function QuoteLink({
  children,
  className = "btn",
  arrow = true,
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
      {arrow && <Icon as={ArrowRight} className="go" />}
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
      <Icon as={MessageCircle} />
      {children}
    </a>
  );
}
