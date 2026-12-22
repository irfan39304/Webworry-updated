import { Icon } from "./Icon";
import { marketCheckedOn, marketCols, marketRows, marketSources } from "@/lib/content";

/** WebWorry first, so its column is the one phones show without swiping. */
const order = [3, 0, 1, 2];

/** Server-rendered comparison table, readable without JavaScript. */
export default function MarketCompare({ id = "compare" }: { id?: string }) {
  return (
    <section className="sec mc-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head center-head" data-reveal>
          <h2 id={`${id}-title`}>
            How we compare
          </h2>
          <p className="lead">
            WebWorry next to the other ways small businesses usually get online.
          </p>
        </div>

        <p className="mc-swipe" aria-hidden="true">Swipe sideways to see the others</p>
        <div className="mc-wrap" data-reveal tabIndex={0} role="region" aria-label="Price comparison table">
          <table className="mc">
            <caption className="sr-only">
              Cost and features of a DIY website builder, a freelancer, a typical agency and WebWorry
            </caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Compare</span></th>
                {order.map((i) => [marketCols[i], i] as const).map(([c, i]) => (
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
                  {order.map((i) => [r.v[i], i] as const).map(([v, i]) => (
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

      </div>
    </section>
  );
}
