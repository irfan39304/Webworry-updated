import Link from "next/link";
import { Icon } from "./Icon";
import { proofChecks, reasons, seals } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { d } from "@/lib/ui";

/** Row of big figures under the home hero. Each one is a real, checkable promise. */
export function TrustSeals() {
  return (
    <section className="facts" aria-label="What every WebWorry client gets">
      <ul className="wrap facts-row">
        {seals.map((s) => (
          <li key={s.t}>
            <b>{s.v}</b>
            <span>{s.t}</span>
            <small>{s.d}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Home page: the reasons to pick WebWorry. Only things we put in writing or a visitor can check, never invented reviews. */
export function WhyUs() {
  return (
    <section className="sec why-us" id="why-us" aria-labelledby="why-us-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="why-us-title">Why choose WebWorry?</h2>
          <p className="lead">You take no risk until you&apos;ve seen the price. These four things go in your written quote.</p>
        </div>
        <ul className="wu-list" data-reveal>
          {reasons.map((r) => (
            <li key={r.t}>
              <Icon name={r.icon} size={28} />
              <b>{r.t}</b>
              <p>{r.d}</p>
            </li>
          ))}
        </ul>
        <p className="wu-check" data-reveal>
          We&apos;re a young studio, so we don&apos;t show made-up reviews. Check us yourself:{" "}
          <a href={proofChecks[0].href} target="_blank" rel="noopener noreferrer">test this site&apos;s speed on Google</a>,{" "}
          <Link href="/100-dollar-website">read what $100 includes</Link> or <Link href="/about">see who we are</Link>.
        </p>
      </div>
    </section>
  );
}

/** "Don't take our word for it": proof a visitor can check in a minute. */
export function ProofCheck({ here }: { here?: string } = {}) {
  return (
    <section className="sec proof" id="check-us" aria-labelledby="proof-title">
      <div className="wrap proof-grid">
        <div className="head proof-head" data-reveal>
            <h2 id="proof-title">
              Check us <span className="grad">before you pay a cent.</span>
            </h2>
            <p className="lead">
              We&apos;re a young studio, so we won&apos;t show you made-up reviews. Here&apos;s what you can check for
              yourself in a few minutes.
            </p>
        </div>
          <ol className="proof-list">
            {proofChecks.map((p, i) => {
              const self = p.href === here;
              const href = p.href === "whatsapp" ? whatsappLink() : self ? "/pricing" : p.href;
              const ext = p.external || p.href === "whatsapp";
              const label = (
                <>
                  {self ? "Compare all packages" : p.cta} <Icon name="arrow-up-right" size={14} />
                </>
              );
              return (
                <li key={p.t} data-reveal style={d(i * 0.06)}>
                  <Icon name={p.icon} size={30} />
                  <div>
                    <b>{p.t}</b>
                    <p>{p.d}</p>
                    {ext ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    ) : (
                      <Link href={href}>{label}</Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
      </div>
    </section>
  );
}
