import Link from "next/link";
import { WhatsAppIcon } from "./Icon";
import { whatsappLink } from "@/lib/site";

export default function CtaBand({
  title = "Get a fixed price for your website",
  sub = "Tell us about your business. We reply within 24 hours with what we would build and one exact price, from $100.",
  href = "/contact",
}: {
  title?: string;
  sub?: string;
  href?: string;
}) {
  return (
    <section className="cta-band" aria-label="Get started">
      <div className="wrap cta-in" data-reveal>
        <div className="cta-copy">
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-primary btn-lg" href={href} data-plan="starter">
            Get a free quote
          </Link>
          <a className="btn btn-ghost btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
