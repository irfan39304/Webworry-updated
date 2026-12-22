import { Icon } from "./Icon";

export default function Faq({
  items,
  title = "Questions? Straight answers.",
  id = "faq",
}: {
  items: { q: string; a: string }[];
  title?: string;
  id?: string;
}) {
  // Folding away a single question would save nothing.
  const first = items.length > 6 ? 5 : items.length;
  const row = (f: { q: string; a: string }) => (
    <details key={f.q}>
      <summary>
        <span>{f.q}</span>
        <Icon name="chevron" size={20} className="chev" />
      </summary>
      <p>{f.a}</p>
    </details>
  );
  return (
    <section className="sec faq-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap faq-wrap">
        <div className="head" data-reveal>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="faq">
          {items.slice(0, first).map(row)}
          {items.length > first && (
            <details className="faq-more">
              <summary>
                <span>Show {items.length - first} more questions</span>
                <Icon name="chevron" size={20} className="chev" />
              </summary>
              {items.slice(first).map(row)}
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
