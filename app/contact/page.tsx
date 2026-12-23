import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/data/metadata";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Get a Website Quote",
  "Get a quote for your small business website. Fill in a short form or message WebWorry on WhatsApp, and we’ll reply with a plan and a price.",
);

/** The quote form itself sits at the foot of every page, in app/layout.tsx. */
export default function ContactPage() {
  return (
    <PageHero
      crumbs={[{ href: "/contact", label: "Contact" }]}
      className="short"
      title="Let’s get your website started"
      intro="Send a few details. We’ll ask about anything that’s unclear, then come back with a list of pages and a price."
    />
  );
}
