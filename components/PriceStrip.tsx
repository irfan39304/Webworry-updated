import Link from "next/link";
import { Icon } from "./Icon";
import { packages } from "@/lib/packages";
import { costOver } from "@/lib/runningCosts";

const [low, high] = costOver(1, 0);

/** The packages at a glance. The feature lists, price calculator and full cost are on /pricing. */
export default function PriceStrip({ id = "pricing" }: { id?: string }) {
  return (
    <section className="sec price-strip-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="price-strip" data-reveal>
          <div className="ps-intro">
            <span className="eyebrow">Simple pricing</span>
            <h2 id={`${id}-title`}>Fixed prices, <span className="grad">agreed before you pay.</span></h2>
            <p>Every package includes mobile design, SEO setup and a written scope before you pay.</p>
          </div>
          <ul className="ps-plans">
            {packages.map((p) => (
              <li key={p.id} className={p.featured ? "feat" : undefined}>
                <b>{p.name}</b>
                <span className="ps-price">${p.price}</span>
                <small>Up to {p.maxPages} pages</small>
              </li>
            ))}
            <li>
              <b>Bigger project</b>
              <span className="ps-price ps-custom">Custom quote</span>
              <small>Over {packages[2].maxPages} pages, stores and apps</small>
            </li>
          </ul>
          <p className="ps-note">
            You pay for your domain and hosting separately, usually about ${low} to ${high} in the first year.{" "}
            <Link href="/pricing#total-cost">See the full cost</Link>
          </p>
          <div className="ps-actions">
            <a className="btn btn-lime" href="#contact" data-plan="starter">
              Get my $100 website <Icon name="arrow-up-right" size={16} />
            </a>
            <Link className="btn btn-ghost" href="/pricing#builder">
              Work out my price
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
