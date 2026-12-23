import type { Faq } from "@/data/faqs";
import { WhatsAppLink } from "./links";

export function FaqSection({ title, items }: { title: string; items: Faq[] }) {
  return (
    <section className="faq" id="faq">
      <div className="w">
        <div>
          <h2>{title}</h2>
          <p className="lead">
            Anything else? Ask us directly and we’ll answer in plain words.
          </p>
          <WhatsAppLink className="btn line">Ask on WhatsApp</WhatsAppLink>
        </div>
        <div>
          {items.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
