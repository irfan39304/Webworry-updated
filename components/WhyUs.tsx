import Link from "next/link";
import { Icon } from "./Icon";
import { MyBrand } from "./MyBrand";
import Wordmark from "./Wordmark";
import { proofChecks, reasons } from "@/lib/content";
import { packages } from "@/lib/packages";
import { site } from "@/lib/site";

const starter = packages[0];

/** Why WebWorry, shown with the thing that proves it: the written quote every client gets before paying. */
export default function WhyUs() {
  return (
    <section className="sec sec-alt" id="why-us" aria-labelledby="why-us-title">
      <div className="wrap why">
        <div className="why-copy" data-reveal>
          <h2 id="why-us-title">You see it all in writing before you pay</h2>
          <ul className="why-list">
            {reasons.map((r) => (
              <li key={r.t}>
                <Icon name={r.icon} size={22} />
                <div>
                  <b>{r.t}</b>
                  <p>{r.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="why-check">
            We&apos;re a young studio, so we don&apos;t show made-up reviews. Check us yourself:{" "}
            <a href={proofChecks[0].href} target="_blank" rel="noopener noreferrer">test this site&apos;s speed on Google</a> or{" "}
            <Link href="/about">read who we are</Link>.
          </p>
        </div>

        <figure className="quote" data-reveal>
          <div className="quote-top">
            <Wordmark />
            <span>Sample quote</span>
          </div>
          <p className="quote-for">
            <small>Prepared for</small>
            <b><MyBrand fallback="Your business" /></b>
          </p>
          <dl>
            <div><dt>{starter.name} website, up to {starter.maxPages} pages</dt><dd>${starter.price}</dd></div>
            <div><dt>Design matched to your brand and photos</dt><dd>Included</dd></div>
            <div><dt>Phone version, contact form, WhatsApp button</dt><dd>Included</dd></div>
            <div><dt>Page titles and descriptions for Google</dt><dd>Included</dd></div>
            <div><dt>One round of changes</dt><dd>Included</dd></div>
            <div className="quote-total"><dt>Total, paid once</dt><dd>${starter.price}</dd></div>
          </dl>
          <figcaption>
            Typical build time {site.turnaround}. Domain and hosting are paid to those companies directly and listed in your quote.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
