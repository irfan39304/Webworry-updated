import { Icon } from "./Icon";
import { d } from "@/lib/ui";

export default function Faq({
  items,
  title = "Questions? Straight answers.",
  id = "faq",
}: {
  items: { q: string; a: string }[];
  title?: string;
  id?: string;
}) {
  return (
    <section className="sec sec-alt" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap narrow">
        <div className="head" data-reveal>
          <span className="eyebrow">FAQ</span>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="faq">
          {items.map((f, i) => (
            <details key={f.q} data-reveal style={d(Math.min(i, 4) * 0.05)}>
              <summary>
                <span>{f.q}</span>
                <Icon name="chevron" size={20} className="chev" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
