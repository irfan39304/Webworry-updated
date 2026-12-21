import Link from "next/link";
import { Icon } from "./Icon";
import { packages } from "@/lib/content";

/** Compact pricing summary for inner pages. The full comparison lives on /pricing. */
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
                <small>{p.features[0]}</small>
              </li>
            ))}
          </ul>
          <div className="ps-actions">
            <a className="btn btn-lime" href="#contact" data-plan="starter">
              Get my $100 website <Icon name="arrow-up-right" size={16} />
            </a>
            <Link className="btn btn-ghost" href="/pricing">
              Compare packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
