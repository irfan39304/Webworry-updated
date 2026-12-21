import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import { heroPhoto, photo, photoAlt } from "@/lib/photos";
import DesignCard from "./DesignCard";
import { d } from "@/lib/ui";
import { industries } from "@/lib/industries";
import PostCover from "./PostCover";
import { services } from "@/lib/services";
import { designs } from "@/lib/designs";
import { posts } from "@/lib/posts";
import {
  promise,
  steps,
  techStack,
  trustItems,
  visibleTestimonials,
} from "@/lib/content";

export function DesignsShowcase({ limit = 6, offset = 0 }: { limit?: number; offset?: number }) {
  return (
    <section className="sec" id="designs" aria-labelledby="designs-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Themes or fully custom</span>
          <h2 id="designs-title">
            Pick a theme you love, <span className="grad">or dream up your own.</span>
          </h2>
          <p className="lead">
            Start from a premium theme and we tailor it with your logo, colors, words and photos. Have your own idea?
            We&apos;ll design it from scratch. Both start at $100.
          </p>
        </div>
        <div className="dgrid">
          {designs.slice(offset, offset + limit).map((ds, i) => (
            <DesignCard key={ds.slug} design={ds} index={i} />
          ))}
        </div>
        <div className="center-cta" data-reveal>
          <Link className="btn btn-ghost btn-lg" href="/designs">
            See all {designs.length} themes <Icon name="arrow-up-right" size={18} />
          </Link>
          <a className="btn btn-lime btn-lg" href="#contact" data-design="custom" data-plan="starter">
            Start a custom design
          </a>
        </div>
      </div>
    </section>
  );
}

export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <section className="sec" id="services" aria-labelledby="services-title">
      <div className="wrap">
        {heading && (
          <div className="head" data-reveal>
            <span className="eyebrow">Our services</span>
            <h2 id="services-title">
              Web development &amp; design services to <span className="grad">get you found.</span>
            </h2>
            <p className="lead">
              From a $100 starter website to custom software, we build fast, secure, search-friendly digital products
              for businesses in the USA and worldwide.
            </p>
          </div>
        )}
        <div className="bento">
          {services.map((s, i) => {
            const src = photo(`services/${s.slug}`);
            return (
            <Link href={`/services/${s.slug}`} className={`card bento-card${src ? " svc-photo" : ""}`} key={s.slug} data-reveal data-spot style={d((i % 4) * 0.06)}>
              {src && (
                <span className="svc-img">
                  <Image src={src} alt={photoAlt(`services/${s.slug}`, s.name)} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 300px" />
                </span>
              )}
              <span className="icon-box">
                <Icon name={s.icon} size={22} />
              </span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="more">
                {s.priceNote} <Icon name="arrow-up-right" size={15} />
              </span>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="sec sec-sun" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">How it works</span>
          <h2 id="process-title">
            From first message to <span className="grad">live website</span> in 4 simple steps.
          </h2>
          <p className="lead">No jargon, no mystery. You&apos;ll always know what&apos;s happening and what comes next.</p>
        </div>

        <ol className="steps">
          {steps.map((s, i) => (
            <li className="step" key={s.n} data-reveal style={d(i * 0.12)}>
              <span className="step-n">{s.n}</span>
              <span className="step-ic">
                <Icon name={s.icon} size={22} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="sec" id="industries" aria-labelledby="ind-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Who we help</span>
          <h2 id="ind-title">
            Websites made for <span className="grad">your kind of business.</span>
          </h2>
          <p className="lead">
            From restaurants to contractors, every business has different customers. Explore how we build for yours.
          </p>
        </div>

        <div className="mosaic">
          {industries.map((ind, i) => {
            const src = heroPhoto(ind.slug);
            const big = i === 0 || i === 5;
            return (
              <Link href={`/websites-for/${ind.slug}`} className={`tile${big ? " tile-big" : ""}`} key={ind.slug} data-reveal style={d((i % 4) * 0.06)}>
                {src && (
                  <Image
                    src={src}
                    alt={photoAlt(ind.slug, ind.name)}
                    fill
                    sizes={big ? "(max-width: 640px) 100vw, (max-width: 1000px) 100vw, 640px" : "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 320px"}
                  />
                )}
                <span className="tile-shade" aria-hidden="true" />
                <span className="tile-body">
                  <span className="tile-ic"><Icon name={ind.icon} size={18} /></span>
                  <span className="tile-name">{ind.name}</span>
                  <span className="tile-text">{ind.short}</span>
                  <span className="tile-go">
                    See how we build it <Icon name="arrow-up-right" size={15} />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="sec sec-alt" id="trust" aria-labelledby="trust-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Hire with confidence</span>
          <h2 id="trust-title">
            Built on <span className="grad">trust, clarity</span> and care.
          </h2>
          <p className="lead">Ordering a website should feel safe. Here&apos;s how we make sure it does.</p>
        </div>

        <div className="promise" data-reveal>
          <div className="promise-head">
            <span className="icon-box lime big">
              <Icon name="shield" size={28} />
            </span>
            <div>
              <h3>The WebWorry Promise</h3>
              <p>What you can count on from the first message to launch day.</p>
            </div>
          </div>
          <ul className="promise-grid">
            {promise.map((p) => (
              <li key={p.t}>
                <Icon name={p.icon} size={20} />
                <div>
                  <b>{p.t}</b>
                  <small>{p.d}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="trust-grid">
          {trustItems.map((t, i) => (
            <article className="trust-item" key={t.title} data-reveal style={d((i % 3) * 0.08)}>
              <span className="icon-box lime">
                <Icon name={t.icon} size={22} />
              </span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="tech" data-reveal>
          <span>Built with modern, search-friendly technology</span>
          <ul>
            {techStack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        {visibleTestimonials.length > 0 && (
          <div className="reviews">
            {visibleTestimonials.map((t, i) => (
              <blockquote className={`card review${t.sample ? " is-sample" : ""}`} key={`${t.name}-${i}`} data-reveal>
                {t.sample && <span className="sample-stamp">SAMPLE: not a real customer</span>}
                <div className="stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Icon key={k} name="star" size={16} />
                  ))}
                </div>
                <p>“{t.quote}”</p>
                <footer>
                  <b>{t.name}</b> <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function UsaStrip() {
  return (
    <section className="usa" aria-labelledby="usa-title">
      <div className="wrap usa-in" data-reveal>
        <div>
          <span className="eyebrow">Serving the USA</span>
          <h2 id="usa-title">
            A web development team for <span className="grad">US small businesses.</span>
          </h2>
          <p className="lead">
            We&apos;re based in Pakistan and work remotely with businesses across the United States: pricing in USD,
            calls scheduled around your hours, and websites built with US customers and Google in mind.
          </p>
          <div className="hero-cta">
            <Link className="btn btn-lime" href="/website-design-usa">
              Web design for US businesses <Icon name="arrow-up-right" size={16} />
            </Link>
            <Link className="btn btn-ghost" href="/about">
              About WebWorry
            </Link>
          </div>
        </div>
        <ul className="usa-points">
          <li><Icon name="wallet" size={20} /> Prices in US dollars</li>
          <li><Icon name="clock" size={20} /> Calls around US business hours</li>
          <li><Icon name="search" size={20} /> Local SEO-friendly structure</li>
          <li><Icon name="lock" size={20} /> Privacy and accessibility-minded builds</li>
        </ul>
      </div>
    </section>
  );
}

export function BlogTeaser() {
  return (
    <section className="sec" aria-labelledby="blog-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Guides</span>
          <h2 id="blog-title">
            Website &amp; SEO advice for <span className="grad">small business owners.</span>
          </h2>
        </div>
        <div className="post-grid">
          {posts.slice(0, 3).map((p, i) => (
            <Link href={`/blog/${p.slug}`} className="card post-card" key={p.slug} data-reveal data-spot style={d(i * 0.08)}>
              <PostCover slug={p.slug} />
              <span className="tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <span className="more">
                {p.readMinutes} min read <Icon name="arrow-up-right" size={15} />
              </span>
            </Link>
          ))}
        </div>
        <div className="center-cta" data-reveal>
          <Link className="btn btn-ghost" href="/blog">
            Read all guides <Icon name="arrow-up-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
