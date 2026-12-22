import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import { heroPhoto, photoAlt } from "@/lib/photos";
import { d } from "@/lib/ui";
import { industries } from "@/lib/industries";
import PostCover from "./PostCover";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import {
  promise,
  steps,
  techStack,
  visibleTestimonials,
} from "@/lib/content";

export function Process() {
  return (
    <section className="sec sec-sun" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="process-title">
            From first message to <span className="grad">live website</span> in 4 simple steps.
          </h2>
          <p className="lead">No jargon, no mystery. You&apos;ll always know what&apos;s happening and what comes next.</p>
        </div>

        <ol className="steps">
          {steps.map((s, i) => (
            <li className="step" key={s.n} data-reveal style={d(i * 0.12)}>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Businesses without a page of their own, linked to the page or theme that suits them best. */
const alsoFor: [name: string, href: string][] = [
  ["florists", "/designs/shoply"],
  ["bakeries", "/websites-for/restaurants"],
  ["food trucks and stalls", "/websites-for/restaurants"],
  ["grocery stores", "/designs/shoply"],
  ["clothing stores", "/websites-for/online-stores"],
  ["jewelry stores", "/websites-for/online-stores"],
  ["furniture stores", "/websites-for/online-stores"],
  ["cosmetics and perfume stores", "/designs/shoply"],
  ["pharmacies", "/websites-for/clinics"],
  ["pet clinics", "/websites-for/clinics"],
  ["barbers", "/websites-for/salons"],
  ["tradespeople", "/websites-for/home-services"],
  ["freelancers", "/designs/studio-nine"],
];

export function Industries() {
  return (
    <section className="sec" id="industries" aria-labelledby="ind-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="ind-title">
            Websites made for <span className="grad">your kind of business.</span>
          </h2>
          <p className="lead">
            Pick yours to see what your customers look for and what your site needs.
          </p>
        </div>

        <ul className="inds">
          {industries.map((ind, i) => {
            const src = heroPhoto(ind.slug);
            return (
              <li key={ind.slug} data-reveal style={d((i % 5) * 0.05)}>
                <Link href={`/websites-for/${ind.slug}`}>
                  <span className="inds-pic">
                    {src && <Image src={src} alt={photoAlt(ind.slug, ind.name)} fill sizes="(max-width: 640px) 46vw, (max-width: 1000px) 33vw, 240px" />}
                  </span>
                  <span className="inds-name">{ind.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="biz-line" data-reveal>
          <b>We also build for</b>{" "}
          {alsoFor.map(([name, href]) => (
            <Fragment key={name}><Link href={href} prefetch={false}>{name}</Link>, </Fragment>
          ))}
          and any other business that needs a website.
        </p>
        <p className="svc-line">
          <b>Need something else?</b>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>
          ))}
        </p>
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
