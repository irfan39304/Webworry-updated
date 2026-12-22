import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import { heroPhoto } from "@/lib/photos";
import { industries } from "@/lib/industries";
import { site } from "@/lib/site";
import {
  promise,
  steps,
  techStack,
  visibleTestimonials,
} from "@/lib/content";

export function Process() {
  return (
    <section className="sec" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="process-title">How it works</h2>
          <p className="lead">Four steps, usually {site.turnaround} from start to finish. You always know what comes next.</p>
        </div>
        <ol className="steps" data-reveal>
          {steps.map((s, i) => (
            <li key={s.n}>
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
      <div className="wrap inds-wrap">
        <div className="head" data-reveal>
          <h2 id="ind-title">Made for your kind of business</h2>
          <p className="lead">See what your customers look for, and what your website needs to have.</p>
          <p className="biz-line">
            We also build for{" "}
            {alsoFor.map(([name, href]) => (
              <Fragment key={name}><Link href={href} prefetch={false}>{name}</Link>, </Fragment>
            ))}
            and any other business that needs a website.
          </p>
        </div>
        <ul className="inds" data-reveal>
          {industries.map((ind) => {
            const src = heroPhoto(ind.slug);
            return (
              <li key={ind.slug}>
                <Link href={`/websites-for/${ind.slug}`} prefetch={false}>
                  {src && <Image src={src} alt="" width={128} height={128} sizes="64px" />}
                  <span>{ind.name}</span>
                  <Icon name="arrow" size={18} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="sec sec-alt" id="trust" aria-labelledby="trust-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="trust-title">
            What you can count on
          </h2>
          <p className="lead">Ordering a website should feel safe. Here&apos;s how we make sure it does.</p>
        </div>

        <div className="promise" data-reveal>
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
