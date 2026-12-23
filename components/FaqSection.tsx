import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

export function FaqSection({ title, items }: { title: string; items: Faq[] }) {
  return (
    <section className="faq" id="faq">
      <div className="w">
        <div>
          <h2>{title}</h2>
          <Picture
            name="faq"
            alt="A florist typing on a laptop at her workbench"
            sizes="500px"
          />
        </div>
        <div>
          {items.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>
                {item.question}
                <Icon as={Plus} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
