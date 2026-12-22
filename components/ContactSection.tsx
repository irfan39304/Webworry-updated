import type { ReactNode } from "react";
import ContactForm from "./ContactForm";
import { Icon, WhatsAppIcon } from "./Icon";
import { Breadcrumbs } from "./PageHero";
import { designs } from "@/lib/designs";
import { d } from "@/lib/ui";
import { site, whatsappLink } from "@/lib/site";

const options = designs.map(({ slug, name, category }) => ({ slug, name, category }));

/** `page` makes this the top of /contact: breadcrumb and h1, with the form on the first screen. */
export default function ContactSection({ title, page = false }: { title?: ReactNode; page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <section className={`sec contact on-blue${page ? " contact-page" : ""}`} id="contact" aria-labelledby="contact-title">
      <div className={"wrap contact-grid"}>
        <div className="contact-copy" data-reveal>
          {page && <Breadcrumbs crumbs={[{ name: "Contact", href: "/contact" }]} />}
          <Title id="contact-title">
            {title ?? (
              <>
                Ready for a website that <span className="grad">brings in customers?</span>
              </>
            )}
          </Title>
          <p className="lead">
            Your name and an email or WhatsApp number are enough to start. We reply with what we&apos;d build, how long it takes and one exact
            price.
          </p>

          <ul className="contact-list">
            <li>
              <Icon name="clock" size={26} />
              <div><b>A person replies within {site.replyTime}</b><small>From the team that builds your website.</small></div>
            </li>
            <li>
              <Icon name="wallet" size={26} />
              <div><b>The quote is free</b><small>You only pay once you agree to it in writing.</small></div>
            </li>
            <li>
              <Icon name="mail" size={26} />
              <div><b><a href={`mailto:${site.email}`}>{site.email}</a></b><small>If you prefer your own email app.</small></div>
            </li>
          </ul>

          <a className="btn-wa-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} /> Chat on WhatsApp <span className="wa-num">{site.phone}</span>
          </a>
        </div>

        <div data-reveal style={d(0.12)}>
          <ContactForm designOptions={options} />
        </div>
      </div>
    </section>
  );
}
