import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { WhatsAppLink } from "./links";
import { Picture } from "./Picture";
import { QuoteForm } from "./QuoteForm";

type Props = { title?: string; text?: string };

export function Contact({
  title = "Tell us about your business",
  text = "Fill in the form, or message us on WhatsApp if that’s easier.",
}: Props) {
  return (
    <section className="ct" id="contact">
      <div className="w">
        <div className="g">
          <div className="l">
            <h2>{title}</h2>
            <p className="lead">{text}</p>
            <Picture
              name="contact"
              alt="A shop owner at her door next to an open sign"
              sizes="(max-width: 940px) 100vw, 600px"
            />
            <div className="dir">
              <WhatsAppLink className="wa">
                <span>
                  {site.whatsapp.display}
                  <small>WhatsApp</small>
                </span>
              </WhatsAppLink>
              <a href={`mailto:${site.email}`}>
                <Icon as={Mail} />
                <span>
                  {site.email}
                  <small>Email</small>
                </span>
              </a>
            </div>
          </div>
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
