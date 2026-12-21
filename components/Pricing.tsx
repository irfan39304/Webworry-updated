import { Icon } from "./Icon";
import { d } from "@/lib/ui";
import { packages } from "@/lib/content";

export default function Pricing({ id = "pricing", heading = true }: { id?: string; heading?: boolean }) {
  return (
    <section className="sec pricing" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Simple pricing</span>
          <h2 id={`${id}-title`}>
            {heading ? (
              <>
                Clear prices. <span className="grad">No hidden fees.</span>
              </>
            ) : (
              <>Website packages</>
            )}
          </h2>
          <p className="lead">
            Start with a $100 website today and upgrade when your business is ready. Every price is a starting price
            with the scope confirmed in writing first.
          </p>
        </div>

        <div className="price-grid">
          {packages.map((p, i) => (
            <article className={`price-card${p.featured ? " feat" : ""}`} key={p.id} data-tilt="4" data-reveal style={d(i * 0.1)}>
              {p.badge && <span className="ribbon">{p.badge}</span>}
              <span className="price-label">{p.label}</span>
              <h3>{p.name}</h3>
              <div className="price">
                <span className="cur">$</span>
                <span className="amt">{p.price}</span>
                <span className="per">starting price</span>
              </div>
              <p className="price-blurb">{p.blurb}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={16} /> {f}
                  </li>
                ))}
              </ul>
              <a
                className={`btn ${p.featured || p.id === "starter" ? "btn-lime shine" : "btn-ghost"} btn-block`}
                href="#contact"
                data-plan={p.id}
              >
                {p.cta} <Icon name="arrow-up-right" size={16} />
              </a>
            </article>
          ))}
        </div>

        <p className="fine" data-reveal>
          Starting prices. Final scope, content, integrations, domain and hosting requirements are confirmed in your
          written quote before work begins.
        </p>
      </div>
    </section>
  );
}
