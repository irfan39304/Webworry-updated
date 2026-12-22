import { Icon, WhatsAppIcon } from "./Icon";
import { whatsappLink } from "@/lib/site";
import { d } from "@/lib/ui";
import { packages } from "@/lib/content";

export default function Pricing({ id = "pricing", heading = true }: { id?: string; heading?: boolean }) {
  return (
    <section className="sec pricing" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head" data-reveal>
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
            These are starting prices. You get one exact price in writing before you pay, and the final invoice matches it.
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

        <div className="price-big" data-reveal>
          <div>
            <h3>Need more than {packages[2].maxPages} pages?</h3>
            <p>Big websites, online stores and custom software get their own quote, with one fixed price in writing.</p>
          </div>
          <a className="btn btn-ghost btn-lg" href="#contact" data-plan="custom">
            Get a custom quote <Icon name="arrow-up-right" size={16} />
          </a>
          <a className="btn btn-wa btn-lg" href={whatsappLink()} data-plan="custom" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
        </div>

        <p className="fine" data-reveal>
          Starting prices. You pay for your domain and hosting separately. Final scope, content and integrations are
          confirmed in your written quote before work begins.
        </p>
      </div>
    </section>
  );
}
