import Link from "next/link";
import { Icon } from "./Icon";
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
    <section className="cta-band on-sun" aria-label="Get started">
      <div className="wrap cta-in" data-reveal>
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
