"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon, WhatsAppIcon, type IconName } from "./Icon";
import { packages, type Pkg } from "@/lib/packages";
import { site, whatsappLink } from "@/lib/site";

type Tier = 0 | 1 | 2 | 3; // starter, business, growth, custom quote

const features: { id: string; label: string; icon: IconName; tier: Tier; note: string }[] = [
  { id: "form", label: "Contact form + WhatsApp", icon: "message", tier: 0, note: "Included in every package" },
  { id: "seo", label: "On-page SEO setup", icon: "search", tier: 0, note: "Included in every package" },
  { id: "maps", label: "Google Maps, gallery & socials", icon: "globe", tier: 1, note: "Business and up" },
  { id: "blog", label: "Blog / news section", icon: "book", tier: 1, note: "Business and up" },
  { id: "booking", label: "Bookings & appointments", icon: "calendar", tier: 2, note: "Growth and up" },
  { id: "custom", label: "Custom sections & integrations", icon: "layers", tier: 2, note: "Growth and up" },
  { id: "store", label: "Online store & payments", icon: "shopping", tier: 3, note: "Quoted individually" },
  { id: "app", label: "Web app / custom software", icon: "code", tier: 3, note: "Quoted individually" },
];

const [starterMax, businessMax, growthMax] = packages.map((p) => p.maxPages);
const SLIDER_MAX = growthMax + 5; // the end of the slider means "bigger than Growth", a custom quote
const pageTier = (n: number): Tier => (n <= starterMax ? 0 : n <= businessMax ? 1 : n <= growthMax ? 2 : 3);
const pos = (n: number) => `${((n - 1) / (SLIDER_MAX - 1)) * 100}%`;

function useAnimatedNumber(value: number) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 500, 1);
      const v = a + (value - a) * (1 - Math.pow(1 - p, 3));
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return Math.round(shown);
}

/** Interactive "build your website" estimator. Recommends a package from pages + features; never invents prices. */
export default function PriceBuilder() {
  const [pages, setPages] = useState(3);
  const [picked, setPicked] = useState<string[]>(["form", "seo"]);

  const tier = useMemo<Tier>(() => {
    const ft = Math.max(0, ...features.filter((f) => picked.includes(f.id)).map((f) => f.tier)) as Tier;
    return Math.max(pageTier(pages), ft) as Tier;
  }, [pages, picked]);

  const pkg: Pkg | undefined = tier < 3 ? packages[tier] : undefined;
  const price = useAnimatedNumber(pkg?.price ?? packages[2].price);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const summary = `Hi WebWorry! I used your website builder: ${pages} page${pages > 1 ? "s" : ""}, features: ${
    features.filter((f) => picked.includes(f.id)).map((f) => f.label).join(", ") || "basics"
  }. Recommended: ${pkg ? `${pkg.name} ($${pkg.price})` : "custom quote"}. Can you confirm the quote?`;

  const chosen = features.filter((f) => picked.includes(f.id)).map((f) => f.label);
  const brief = `I'd like a website with ${pages}${pages > growthMax ? "+" : ""} page${pages > 1 ? "s" : ""}${chosen.length ? `, including: ${chosen.join(", ")}` : ""}.\n\nAbout my business: `;

  return (
    <section className="sec pb-sec" id="builder" aria-labelledby="builder-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="builder-title">
            Know your price <span className="grad">before we even talk.</span>
          </h2>
          <p className="lead">Pick how many pages you need and what the site should do. We&apos;ll show the right package instantly.</p>
        </div>

        <div className="pb" data-reveal>
          <div className="pb-controls">
            <div className="pb-block">
              <div className="pb-label">
                <label htmlFor="pb-pages">How many pages?</label>
                <output htmlFor="pb-pages" className="pb-pages-out">
                  {pages}
                  {pages > growthMax ? "+" : ""} page{pages > 1 ? "s" : ""}
                </output>
              </div>
              <input
                id="pb-pages"
                className="pb-range"
                type="range"
                min={1}
                max={SLIDER_MAX}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                style={{ "--p": pos(pages) } as React.CSSProperties}
              />
              <div className="pb-ticks" aria-hidden="true">
                {[1, starterMax, businessMax, growthMax].map((n) => (
                  <span key={n} style={{ left: pos(n) }}>{n}</span>
                ))}
                <span>{SLIDER_MAX}+</span>
              </div>
            </div>

            <fieldset className="pb-block">
              <legend className="pb-label">What should it do?</legend>
              <div className="pb-feats">
                {features.map((f) => {
                  const on = picked.includes(f.id);
                  return (
                    <button
                      type="button"
                      key={f.id}
                      className={`pb-feat${on ? " on" : ""}`}
                      aria-pressed={on}
                      onClick={() => toggle(f.id)}
                    >
                      <span className="pb-feat-ic"><Icon name={f.icon} size={18} /></span>
                      <span className="pb-feat-t">
                        <b>{f.label}</b>
                        <small>{f.note}</small>
                      </span>
                      <span className="pb-check"><Icon name="check" size={14} /></span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <aside className="pb-result" aria-live="polite">
            <span className="pb-tag">Recommended for you</span>
            <h3>{pkg ? `${pkg.name} website, from` : "Custom project"}</h3>
            <p className="pb-price">
              {pkg ? (
                <>
                  <span className="pb-cur">$</span>
                  {price}
                  <span className="pb-once">paid once</span>
                </>
              ) : (
                <span className="pb-custom">Fixed quote within {site.replyTime}</span>
              )}
            </p>
            <p className="pb-blurb">
              {pkg
                ? pkg.blurb
                : "Online stores, web apps and larger sites are scoped individually. You'll get a written, fixed-price quote before any work starts."}
            </p>
            {pkg && (
              <ul className="pb-incl">
                {pkg.features.slice(0, 5).map((f) => (
                  <li key={f}><Icon name="check" size={15} /> {f}</li>
                ))}
              </ul>
            )}
            <div className="pb-cta">
              <a className="btn btn-lime btn-block" href="#contact" data-plan={pkg?.id ?? "custom"} data-brief={brief}>
                Get a free quote <Icon name="arrow-up-right" size={17} />
              </a>
              <a className="btn btn-wa btn-block" href={whatsappLink(summary)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Send on WhatsApp
              </a>
            </div>
            <small className="pb-fine">Final scope and price confirmed in your written quote. Domain &amp; hosting are separate: see the full cost below.</small>
          </aside>
        </div>
      </div>
    </section>
  );
}
