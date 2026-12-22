import Link from "next/link";
import { Icon } from "./Icon";
import { marketCheckedOn, marketCols, marketRows, marketSources } from "@/lib/content";

/** Server-rendered comparison table: crawlable, quotable by AI answer engines, and the core of the $100 pitch. */
export default function MarketCompare({ id = "compare" }: { id?: string }) {
  return (
    <section className="sec mc-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head center-head" data-reveal>
          <span className="eyebrow">Why pay $3,000?</span>
          <h2 id={`${id}-title`}>
            The same professional website, <span className="grad">without the agency price tag.</span>
          </h2>
          <p className="lead">
            How a WebWorry website compares with the other ways US small businesses usually get online.
          </p>
        </div>

        <p className="mc-swipe" aria-hidden="true">Swipe to compare →</p>
        <div className="mc-wrap" data-reveal tabIndex={0} role="region" aria-label="Price comparison table">
          <table className="mc">
            <caption className="sr-only">
              Cost and features of a DIY website builder, a freelancer, a typical agency and WebWorry
            </caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Compare</span></th>
                {marketCols.map((c, i) => (
                  <th scope="col" key={c} className={i === 3 ? "us" : undefined}>
                    {i === 3 ? (
                      <span className="mc-us-h">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo-mark-80.webp" alt="" width={22} height={22} /> {c}
                      </span>
                    ) : (
                      c
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {marketRows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.v.map((v, i) => (
                    <td key={i} className={i === 3 ? "us" : undefined}>
                      {i === 3 && <Icon name="check" size={15} />} {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mc-note">
          Price ranges are typical figures from published 2026 pricing guides and vary by provider; checked {marketCheckedOn}.
          Sources:{" "}
          {marketSources.map((s, i) => (
            <span key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
              {i < marketSources.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>

        <div className="center-cta" data-reveal>
          <Link className="btn btn-lime btn-lg" href="#builder">
            Price my website in 30 seconds <Icon name="arrow-up-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
