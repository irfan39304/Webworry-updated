import { Icon, type IconName } from "./Icon";

const steps: { icon: IconName; t: string; d: string; day: string }[] = [
  { icon: "message", t: "Tell us about your business", d: "A short chat or form. We send a fixed price in writing.", day: "Day 1" },
  { icon: "palette", t: "We design it", d: "You see the homepage design and ask for changes.", day: "Days 2–3" },
  { icon: "code", t: "We build and optimize it", d: "Mobile, speed, SEO and contact forms, all set up.", day: "Days 4–6" },
  { icon: "rocket", t: "You go live", d: "We launch, connect your domain and hand over everything.", day: "Day 7" },
];

/** Compact visual timeline used beside long text on inner pages. */
export default function MiniProcess({ title = "How your project runs" }: { title?: string }) {
  return (
    <aside className="mini-proc" data-reveal data-spot>
      <b className="mini-proc-t">{title}</b>
      <ol>
        {steps.map((s, i) => (
          <li key={s.t} style={{ "--i": i } as React.CSSProperties}>
            <span className="mp-ic"><Icon name={s.icon} size={18} /></span>
            <div>
              <small>{s.day}</small>
              <strong>{s.t}</strong>
              <p>{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mp-foot"><Icon name="shield" size={14} /> Typical Starter timeline. Bigger projects get their own plan.</p>
    </aside>
  );
}
