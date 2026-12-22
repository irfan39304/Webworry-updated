import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { Icon, type IconName } from "./Icon";
import { themeExtras, themePhotos, type Design } from "@/lib/designs";
import { readable } from "@/lib/color";
import { themeFontVars } from "@/lib/themeFonts";
import { MyBrand, MyLine } from "./MyBrand";
import "./theme-preview.css";

function textOn(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? "#0b0b14" : "#ffffff";
}

export function BrowserFrame({ url = "yourbusiness.com", scroll, children }: { url?: string; scroll?: boolean; children: ReactNode }) {
  return (
    <div className="bframe">
      <div className="bbar">
        <i /><i /><i />
        <span>
          <Icon name="lock" size={11} /> {url}
        </span>
        <em className="bsample" title="Sample brand and stock photos for illustration">Sample site</em>
      </div>
      {scroll ? (
        <div className="bbody scroll" tabIndex={0} role="region" aria-label="Theme preview, scroll to see the full page">{children}</div>
      ) : (
        <div className="bbody">{children}</div>
      )}
    </div>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="pframe">
      <span className="pnotch" />
      <div className="pbody">{children}</div>
    </div>
  );
}

/** Headline with the last word picked out (italic / accent color, depending on the theme). */
function Headline({ text }: { text: string }) {
  const words = text.trim().split(" ");
  const last = words.pop();
  return (
    <span className="tp-h">
      {words.join(" ")} <em>{last}</em>
    </span>
  );
}

/** Where a real site would show reviews. We leave the space open instead of inventing praise. */
const reviewSlots = ["A review from your Google profile", "A customer quote, used with permission", "A photo of a finished job"];
const topIcons: IconName[] = ["phone", "mail", "clock"];

/**
 * A live, photo-led mini website rendered from a theme config, with real-world trust sections
 * (top bar, badges, booking/search bars, stats, space for real reviews, info bar).
 * Sized with container-query units (cqw) so the same markup scales from a thumbnail to a full-page demo.
 */
export default function DesignPreview({ design: d, full = false, mobile = false, eager = false }: { design: Design; full?: boolean; mobile?: boolean; eager?: boolean }) {
  const p = d.palette;
  const x = themeExtras[d.slug];
  // Colours the visitor picks (see PreviewSync) win over the theme's own. -l is readable on dark, -d on light.
  const dark = textOn(p.bg) === "#ffffff";
  const onPhoto = d.layout === "overlay" || d.layout === "center";
  const mine = (light: boolean, own: string) => `var(--my-ac-${light ? "l" : "d"}, ${own})`;
  const ph = themePhotos(d.slug);
  const style = {
    "--bg": p.bg,
    "--ink": p.ink,
    "--ac": `var(--my-ac, ${p.ac})`,
    "--ac2": mine(dark || onPhoto, p.ac2),
    "--soft": p.soft,
    "--ac2t": mine(dark, readable(p.ac2, p.bg)),
    "--act": mine(dark, readable(p.ac, p.bg)),
    "--acx": `var(--my-acx, ${textOn(p.ac)})`,
    "--bgx": textOn(p.bg),
  } as CSSProperties;
  const big = full ? "(max-width: 900px) 100vw, 860px" : mobile ? "260px" : "(max-width: 700px) 92vw, 440px";
  const small = full ? "(max-width: 900px) 50vw, 300px" : "160px";
  const img = (i: number, sizes: string, prio = false) => (
    <Image src={ph[i]} alt={d.photos[i]} fill sizes={sizes} priority={prio} loading={prio ? undefined : "lazy"} />
  );

  return (
    <div className={`tp tp-${d.layout} tp-f-${d.font}${mobile ? " tp-m" : ""}${full ? " tp-full" : ""} ${themeFontVars}`} style={style}>
      <div className="tp-head">
        {x?.topbar && (
          <div className="tp-top">
            {x.topbar.map((t, i) => (
              <span key={t}><Icon name={topIcons[i] ?? "check"} size={11} /> {t}</span>
            ))}
          </div>
        )}
        <header className="tp-nav">
          <span className="tp-logo">
            <Icon name={d.icon} size={14} /> <MyBrand fallback={d.brand} />
          </span>
          <span className="tp-links">
            {d.nav.map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
          <span className="tp-btn">{d.cta}</span>
          <span className="tp-burger" aria-hidden="true"><i /><i /></span>
        </header>
      </div>

      <section className="tp-hero">
        <div className="tp-media">{img(0, big, eager)}</div>
        <div className="tp-copy">
          <small className="tp-kick"><MyLine fallback={d.kicker} /></small>
          <Headline text={d.headline} />
          <span className="tp-p">{d.sub}</span>
          <span className="tp-ctas">
            <i className="tp-b1">{d.cta}</i>
            <i className="tp-b2">{d.cta2}</i>
          </span>
          {x?.note && <span className="tp-proof">{x.note}</span>}
        </div>
        {(d.layout === "split" || d.layout === "editorial") && <div className="tp-float">{img(1, small)}</div>}
        {x?.badges && (
          <div className="tp-badges">
            <small>Good to know</small>
            <span>
              {x.badges.map((b) => (
                <i key={b.t}><Icon name={b.icon} size={14} />{b.t}</i>
              ))}
            </span>
          </div>
        )}
      </section>

      {x?.search && (
        <div className="tp-search">
          {x.search.map(([l, v]) => (
            <span key={l}><small>{l}</small><b>{v} <Icon name="chevron" size={10} /></b></span>
          ))}
          <i className="tp-b1"><Icon name="search" size={12} /> Search</i>
        </div>
      )}

      {d.layout === "bold" && (
        <div className="tp-marq" aria-hidden="true">
          <span>{[...d.gallery, ...d.gallery].map((g, i) => <i key={i}>{g} ✦</i>)}</span>
        </div>
      )}

      {full && x?.booking && (
        <div className="tp-book">
          <b>{x.booking}</b>
          <span className="tp-in">Your full name</span>
          <span className="tp-in">Phone number</span>
          <i className="tp-b1">Submit request</i>
        </div>
      )}

      {full && x && (
        <div className="tp-feats">
          {x.features.map((f) => (
            <span key={f.t}>
              <Icon name={f.icon} size={18} />
              <b>{f.t}<small>{f.d}</small></b>
            </span>
          ))}
        </div>
      )}

      <section className="tp-cards">
        {d.cards.map((c, i) => (
          <div className="tp-card" key={c.t}>
            <span className="tp-cimg">{img(i + 1, small)}</span>
            <b>{c.t}</b>
            <span>{c.d}</span>
          </div>
        ))}
      </section>

      {full && (
        <>
          <section className="tp-about">
            <div className="tp-aimg">{img(3, "(max-width: 900px) 50vw, 420px")}</div>
            <div className="tp-atext">
              <small className="tp-kick">About us</small>
              <span className="tp-t">{d.about.t}</span>
              <span className="tp-tabs"><i>Our mission</i><i>Expertise</i><i>Values</i></span>
              <span className="tp-p">{d.about.d}</span>
              <ul>
                {d.features.slice(0, 4).map((f) => (
                  <li key={f}><Icon name="check" size={12} /> {f}</li>
                ))}
              </ul>
              <i className="tp-b1">{d.cta2}</i>
            </div>
          </section>

          {x && (
            <div className="tp-stats">
              {x.stats.map(([v, l]) => (
                <span key={l}><b>{v}</b>{l}</span>
              ))}
            </div>
          )}

          <section className="tp-gal">
            <span className="tp-t">{d.gallery.join(" · ")}</span>
            <div className="tp-grid">
              {d.gallery.map((g, i) => (
                <figure key={g}>
                  {img(i, i === 0 ? "(max-width: 900px) 60vw, 430px" : small)}
                  <figcaption>{g}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="tp-rev">
            <div>
              <small className="tp-kick">Reviews</small>
              <span className="tp-t">Your customers&apos; words go here</span>
            </div>
            <div className="tp-rgrid">
              {reviewSlots.map((t) => (
                <span className="tp-slot" key={t}>{t}</span>
              ))}
            </div>
          </section>

          <section className="tp-band">
            {img(0, "(max-width: 900px) 100vw, 860px")}
            <span className="tp-t">{d.band}</span>
            <i className="tp-b1">{d.cta}</i>
          </section>

          {x && (
            <div className="tp-info">
              {x.info.map(([ic, l, v]) => (
                <span key={l}>
                  <Icon name={ic} size={16} />
                  <b>{l}<small>{v}</small></b>
                </span>
              ))}
            </div>
          )}

          <footer className="tp-foot">
            <span className="tp-logo"><Icon name={d.icon} size={14} /> <MyBrand fallback={d.brand} /></span>
            <span className="tp-links">{d.nav.map((n) => <i key={n}>{n}</i>)}</span>
            <small>© <MyBrand fallback={d.brand} /> · Privacy · Terms</small>
          </footer>
        </>
      )}
    </div>
  );
}
