import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service & Website Design Agreement",
  description: "The terms that apply when you use the WebWorry website or order our website design and development services, including payments, ownership and revisions.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <article className="sec legal">
      <div className="wrap narrow">
        <h1>Terms of Service</h1>
        <p className="fine">Last updated: December 2026</p>

        <h2>Services &amp; quotes</h2>
        <p>
          Prices shown on this website are starting prices. The final scope, deliverables, timeline and price for
          each project are confirmed in a written quote before work begins.
        </p>

        <h2>Domains &amp; hosting</h2>
        <p>
          You pay for your domain registration and hosting separately. They are not part of our price. Third-party
          tools are also separate costs unless your written quote states otherwise.
        </p>

        <h2>Revisions</h2>
        <p>
          Each package includes a defined number of revision rounds during the build. Additional changes can be
          quoted separately.
        </p>

        <h2>Ownership</h2>
        <p>
          Ownership of deliverables and access arrangements are agreed in your project quote and handed over as
          described there.
        </p>

        <h2>No guarantees on rankings</h2>
        <p>
          We build websites with SEO best practice, but search rankings depend on many factors outside our control,
          so we cannot guarantee any specific position or traffic.
        </p>

        <h2>Contact</h2>
        <p>
          Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </article>
  );
}
