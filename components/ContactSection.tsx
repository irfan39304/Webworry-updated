import type { ReactNode } from "react";
import ContactForm from "./ContactForm";
import { Icon } from "./Icon";
import { designs } from "@/lib/designs";
import { d } from "@/lib/ui";
import { site, whatsappLink } from "@/lib/site";

const options = designs.map(({ slug, name, category }) => ({ slug, name, category }));

/** `formFirst` puts the form above the text on phones (used on /contact, where the hero already says the rest). */
export default function ContactSection({ title, formFirst = false }: { title?: ReactNode; formFirst?: boolean }) {
  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className={`wrap contact-grid${formFirst ? " form-first" : ""}`}>
        <div className="contact-copy" data-reveal>
          <span className="eyebrow">Let&apos;s build it</span>
          <h2 id="contact-title">
            {title ?? (
              <>
                Ready for a website that <span className="grad">brings in customers?</span>
              </>
            )}
          </h2>
          <p className="lead">
            Tell us about your business and get a clear, fixed-price quote. Prefer to chat? Message us on WhatsApp
            and talk to the team directly.
          </p>

          <ul className="contact-list">
            <li>
              <span className="icon-box lime"><Icon name="clock" size={20} /></span>
              <div><b>Reply within {site.replyTime}</b><small>We aim to respond to every inquiry quickly.</small></div>
            </li>
            <li>
              <span className="icon-box lime"><Icon name="wallet" size={20} /></span>
              <div><b>Free, fixed-price quote</b><small>No obligation. You see the full price first.</small></div>
            </li>
            <li>
              <span className="icon-box lime"><Icon name="mail" size={20} /></span>
              <div><b><a href={`mailto:${site.email}`}>{site.email}</a></b><small>Email us anytime.</small></div>
            </li>
          </ul>

          <a className="btn-wa-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="message" size={20} /> Chat on WhatsApp <span className="wa-num">{site.phone}</span>
          </a>
        </div>

        <div data-reveal style={d(0.12)}>
          <ContactForm designOptions={options} />
        </div>
      </div>
    </section>
  );
}
