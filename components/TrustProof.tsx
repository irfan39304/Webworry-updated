import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { proofChecks, seals } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { d } from "@/lib/ui";

/** Seal-style badges (like award seals, but each one is a real, checkable promise). */
export function TrustSeals() {
  return (
    <section className="seals" aria-label="What every WebWorry client gets">
      <ul className="wrap seals-row">
        {seals.map((s, i) => (
          <li className="seal" key={s.t} data-reveal style={d(i * 0.05)}>
            <span className="seal-ring" aria-hidden="true">
              <span className="seal-core">
                <Icon name={s.icon} size={15} />
                <b>{s.v}</b>
              </span>
            </span>
            <span className="seal-text">
              <b>{s.t}</b>
              <small>{s.d}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Don't take our word for it": proof a visitor can check in a minute. */
export function ProofCheck({ here }: { here?: string } = {}) {
  return (
    <section className="sec proof" id="check-us" aria-labelledby="proof-title">
      <div className="wrap proof-grid">
        <div className="proof-media" data-reveal>
          <Image src="/images/site/proof.webp" alt="Small business owner preparing orders at her workshop desk" fill sizes="(max-width: 900px) 100vw, 480px" />
          <div className="proof-chip">
            <span className="proof-dot" aria-hidden="true" />
            <div>
              <b>No payment to ask</b>
              <small>Free quote, fixed price in writing</small>
            </div>
          </div>
        </div>
        <div className="proof-body">
          <div className="head" data-reveal>
            <span className="eyebrow">Don&apos;t take our word for it</span>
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
                  <span className="icon-box lime">
                    <Icon name={p.icon} size={20} />
                  </span>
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
      </div>
    </section>
  );
}
