import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/data/metadata";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy",
  "What happens to the details you share with WebWorry through this website.",
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/privacy", label: "Privacy" }]}
        title="Privacy"
        intro="What this website does, and doesn’t do, with your information."
      />
      <div className="w">
        <div className="text">
          <h2>The quote form</h2>
          <p>
            When you fill in the form, your answers are turned into a message on
            your own device. This website doesn’t store them. Nothing reaches us
            until you send the message yourself, from WhatsApp or your email.
          </p>
          <h2>Messages you send us</h2>
          <p>
            We use what you send to reply, prepare a quote and carry out work
            you ask for. WhatsApp and your email provider handle those messages
            under their own privacy terms.
          </p>
          <h2>Cookies and tracking</h2>
          <p>
            This website doesn’t set cookies or use analytics or advertising
            trackers. The company that hosts it may keep standard technical
            logs, such as IP addresses, to run the service and keep it secure.
          </p>
          <h2>Links to other websites</h2>
          <p>
            Our links to WhatsApp, LinkedIn, Facebook and Instagram take you to
            services with their own privacy policies.
          </p>
          <h2>Your choices</h2>
          <p>
            To see, correct or delete information you’ve sent us, write to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </div>
    </>
  );
}
