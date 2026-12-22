import type { Metadata } from "next";
import HeroDevices from "@/components/HeroDevices";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import { Icon } from "@/components/Icon";
import { whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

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
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Get in touch"
        title={
          <>
            Get your free, fixed-price <span className="grad">website quote.</span>
          </>
        }
        sub="Tell us about your business and pick a theme if you like. We'll reply with a clear scope and price, with no obligation."
        visual={<HeroDevices design="carewell" phone="greenleaf" chips={[{ icon: "clock", text: "Reply in 24h" },{ icon: "mail", text: "No obligation" },{ icon: "shield", text: "Fixed price" }]} />}
      >
        <a className="btn btn-lime btn-lg" href="#contact">
          Fill in the form <Icon name="chevron" size={18} />
        </a>
        <a className="btn btn-ghost btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="message" size={18} /> WhatsApp us
        </a>
      </PageHero>
      <ContactSection formFirst title={<>Tell us about your <span className="grad">project.</span></>} />
    </>
  );
}
