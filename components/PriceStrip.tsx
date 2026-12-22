import Link from "next/link";
import { packages } from "@/lib/packages";
import { costOver } from "@/lib/runningCosts";

const [low, high] = costOver(1, 0);

/** The packages at a glance. The feature lists, price calculator and full cost are on /pricing. */
export default function PriceStrip({ id = "pricing" }: { id?: string }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head head-row" data-reveal>
          <div>
            <h2 id={`${id}-title`}>Simple, fixed prices</h2>
            <p className="lead">Choose by how many pages you need. Every package works on phones, loads fast and is ready for Google.</p>
          </div>
          <Link className="btn btn-ghost" href="/pricing">Compare packages</Link>
        </div>
        <ul className="ps" data-reveal>
          {packages.map((p) => (
            <li key={p.id} className={p.featured ? "feat" : undefined}>
              <b className="ps-name">{p.name}</b>
              <span className="ps-price">${p.price}</span>
              <span className="ps-pages">Up to {p.maxPages} pages</span>
              <p>{p.blurb}</p>
              <a className={`btn ${p.featured ? "btn-primary" : "btn-ghost"} btn-block`} href="#contact" data-plan={p.id}>{p.cta}</a>
            </li>
          ))}
          <li>
            <b className="ps-name">Bigger project</b>
            <span className="ps-price ps-custom">Custom quote</span>
            <span className="ps-pages">Over {packages[2].maxPages} pages</span>
            <p>Hospitals, chains, large stores and custom software, planned with you.</p>
            <a className="btn btn-ghost btn-block" href="#contact" data-plan="custom">Ask for a quote</a>
          </li>
        </ul>
        <p className="fine">
          Starting prices. You pay for your domain and hosting separately, usually about ${low} to ${high} in the first year.{" "}
          <Link href="/pricing#total-cost">See the full cost</Link>
        </p>
      </div>
    </section>
  );
}
