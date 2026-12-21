import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import BrandRibbon from "./BrandRibbon";
import { whatsappLink } from "@/lib/site";

export default function CtaBand({
  title = "Ready to get your business online?",
  sub = "Pick a design, tell us about your business and get a fixed-price quote. Websites start at $100.",
  href = "/contact",
}: {
  title?: string;
  sub?: string;
  href?: string;
}) {
  return (
    <section className="cta-band" aria-label="Get started">
      <div className="wrap cta-in" data-reveal>
        <Image className="cta-bg" src="/images/site/cta.webp" alt="" fill sizes="(max-width: 1240px) 100vw, 1200px" aria-hidden="true" />
        <BrandRibbon className="cta-ribbon" />
        <div className="cta-copy">
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-lime btn-lg shine" href={href} data-plan="starter">
            Get my $100 website <Icon name="arrow-up-right" size={18} />
          </Link>
          <a className="btn btn-ghost btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="message" size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
