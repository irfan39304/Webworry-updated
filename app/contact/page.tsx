import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/data/metadata";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Contact and quotes",
  "Get a quote for your website. Fill in a short form or message WebWorry on WhatsApp.",
);

/** The quote form itself sits at the foot of every page, in app/layout.tsx. */
export default function ContactPage() {
  return (
    <PageHero
      className="short"
      title="Let’s get your website started"
      intro="Send a few details. We’ll ask about anything that’s unclear, then come back with a list of pages and a price."
    />
  );
}
