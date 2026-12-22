import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection",
  description: "How WebWorry collects, uses and protects the information you share with us when you visit our website, request a quote or hire us to build your site.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <article className="sec legal">
      <div className="wrap narrow">
        <h1>Privacy Policy</h1>
        <p className="fine">Last updated: December 2026</p>

        <h2>Information we collect</h2>
        <p>
          When you contact us through the website form, email or WhatsApp, we collect the details you choose to
          share, such as your name, email address, phone number, business name and
          project details.
        </p>

        <h2>How we use it</h2>
        <p>
          We use your information only to respond to your inquiry, provide quotes and deliver the services you
          request. We do not sell your personal information.
        </p>

        <h2>Third-party services</h2>
        <p>
          Inquiries may be processed by our email delivery provider and messaging apps such as WhatsApp. Our website
          is hosted by a third-party hosting provider. These services process data according to their own policies.
        </p>
        <p>
          Our free website checker sends the website address you enter to our server, which opens that public page to run
          the checks and returns the report to you. We don&apos;t store the address or the report. If Google PageSpeed
          Insights is enabled, the address is also sent to Google, which processes it under its own privacy policy.
        </p>

        <h2>Cookies &amp; analytics</h2>
        <p>
          This website does not set advertising cookies. While you browse, your browser remembers which theme or package you
          picked so the quote form can fill it in. That stays on your device and is cleared when you close the tab. We may use Google Analytics 4 to count visits and see which
          pages are useful. It collects anonymous usage data (such as pages viewed, device type and rough location) with IP
          anonymization, and we do not use it for advertising. You can opt out with your browser&apos;s privacy settings or
          Google&apos;s opt-out add-on.
        </p>

        <h2>Your rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal information at any time by emailing{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </article>
  );
}
