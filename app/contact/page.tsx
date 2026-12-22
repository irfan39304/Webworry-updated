import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Contact WebWorry — Get a Free Website Quote",
  description:
    "Contact WebWorry for a free, fixed-price website quote. Email or WhatsApp us, or send the form. Websites from $100 for US small businesses and worldwide clients.",
  path: "/contact",
  keywords: ["contact web development company", "free website quote", "website design quote"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <ContactSection page title="Get your free website quote." />
    </>
  );
}
