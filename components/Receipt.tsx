import Link from "next/link";
import { costOver, runningCosts, yearlyAfterFirst } from "@/lib/runningCosts";
import { site } from "@/lib/site";

const range = ([lo, hi]: readonly [number, number]) => `$${lo}–$${hi}`;

/** The whole cost on one till receipt, including the parts that are paid to other companies. */
export default function Receipt() {
  const rows: [string, string, string][] = [
    ["Starter website", "Up to 3 pages, paid to WebWorry once", `from $${site.startingPrice}`],
    ["Domain name", "yourbusiness.com, paid to the registrar", `about ${range(runningCosts.domain)}`],
    ["Hosting, first year", "Keeps the site online, paid to the host", `about ${range(runningCosts.hostingFirstYear)}`],
    ["WebWorry monthly fee", "There isn't one", "$0"],
  ];
  return (
    <section className="sec rc-sec" id="total-cost" aria-labelledby="receipt-title">
      <div className="wrap rc-grid">
        <div className="rc-copy" data-reveal>
          <h2 id="receipt-title">What it really costs, all of it.</h2>
          <p className="lead">
            ${site.startingPrice} pays for the website. Keeping any website online also needs a domain name and hosting. You
            pay those companies directly, so the accounts are in your name.
          </p>
          <p className="lead">
            Hosts usually charge more after the first year, so plan on about {range(yearlyAfterFirst)} a year from then on. Need writing, photography or more pages? We put
            the price in your quote before you decide.
          </p>
          <div className="hero-cta">
            <a className="btn btn-lime btn-lg" href="#contact" data-plan="starter">Get my price in writing</a>
            <Link className="btn btn-ghost btn-lg" href="/compare">Compare with Wix</Link>
          </div>
        </div>
        <div className="rc-paper" data-reveal>
          <p className="rc-title">Your first year</p>
          <dl>
            {rows.map(([t, note, v]) => (
              <div key={t}>
                <dt>{t}<small>{note}</small></dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="rc-total">
              <dt>First year, total</dt>
              <dd>about {range(costOver(1))}</dd>
            </div>
          </dl>
          <p className="rc-foot">Typical US prices for a .com domain and basic hosting, checked December 2026. Yours are listed in your quote.</p>
        </div>
      </div>
    </section>
  );
}
