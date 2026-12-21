import { Icon } from "./Icon";
import { site } from "@/lib/site";

/** Short, direct answer placed near the top of a page — good for readers, featured snippets and AI answer engines. */
export default function AnswerBox({ q, a, points }: { q: string; a: string; points?: string[] }) {
  const date = new Date(site.lastUpdated);
  return (
    <section className="answer-sec" aria-label="Quick answer">
      <div className="wrap">
        <div className="answer" data-reveal>
          <span className="answer-tag">
            <Icon name="zap" size={14} /> Quick answer
          </span>
          <h2 className="answer-q">{q}</h2>
          <p className="answer-a">{a}</p>
          {points && (
            <ul className="answer-pts">
              {points.map((p) => (
                <li key={p}>
                  <Icon name="check" size={15} /> {p}
                </li>
              ))}
            </ul>
          )}
          <p className="answer-meta">
            Last updated <time dateTime={site.lastUpdated}>{date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time> · by the {site.name} team
          </p>
        </div>
      </div>
    </section>
  );
}
