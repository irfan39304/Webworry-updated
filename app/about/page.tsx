import type { Metadata } from "next";
import { ProofCheck } from "@/components/TrustProof";
import Link from "next/link";
import HeroDevices from "@/components/HeroDevices";
import Team from "@/components/Team";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import RelatedLinks from "@/components/RelatedLinks";
import { Trust } from "@/components/Sections";
import { Icon } from "@/components/Icon";
import { pageMeta } from "@/lib/seo";
import { serviceLink, keyPages } from "@/lib/links";
import { d } from "@/lib/ui";

export const metadata: Metadata = pageMeta({
  title: "About WebWorry — Independent Web Development Studio",
  description:
    "WebWorry is an independent web development and website design studio based in Pakistan, serving US small businesses and clients worldwide with fixed-price, SEO-friendly websites from $100.",
  path: "/about",
  keywords: ["web development studio", "about webworry", "web design company pakistan usa clients"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About WebWorry"
        title={
          <>
            A web development studio that makes <span className="grad">great websites affordable.</span>
          </>
        }
        sub="We started WebWorry because too many good small businesses were priced out of a professional website. So we built a studio around clear scope, modern technology and fair prices."
        visual={<HeroDevices design="studio-nine" phone="launchpad" chips={[{ icon: "users", text: "Real team" },{ icon: "shield", text: "Clear scope" },{ icon: "zap", text: "Modern tech" }]} />}
      >
        <Link className="btn btn-lime btn-lg shine" href="/contact">
          Get a free quote <Icon name="arrow-up-right" size={18} />
        </Link>
      </PageHero>

      <section className="sec sec-light" aria-labelledby="story-title">
        <div className="wrap split-text">
          <div data-reveal>
                        <h2 id="story-title">Small studio. <span className="grad">Serious craft.</span></h2>
          </div>
          <div className="prose" data-reveal style={d(0.1)}>
            <p>
              WebWorry is an independent web development and website design studio based in Pakistan. We work
              remotely with small businesses, startups and local shops across the United States and around the world.
            </p>
            <p>
              Our $100 Starter website exists for one reason: every business deserves a credible online presence.
              We keep the scope focused, build on a modern, search-friendly stack, and tell you exactly what you&apos;re
              getting before you commit.
            </p>
            <p>
              When you need more, like extra pages, an online store, custom software or a web app, we scope it
              clearly and quote it fairly. You can start small and grow with us.
            </p>
            <ul className="fact-row">
              <li><b>$100</b><span>where prices start</span></li>
              <li><b>5–7</b><span>days, typical build</span></li>
              <li><b>24h</b><span>to hear back from us</span></li>
              <li><b>100%</b><span>yours to keep</span></li>
            </ul>
          </div>
        </div>
      </section>

      <Team />
      <Trust />
      <ProofCheck />
      <RelatedLinks
        groups={[
          { heading: "Explore our services", items: ["website-design", "web-app-development", "software-development"].map(serviceLink).filter((x): x is NonNullable<typeof x> => !!x) },
          { heading: "Working with us", items: [keyPages.pricing, keyPages.usa, keyPages.themes] },
          { heading: "Check us out", items: [keyPages.compare, keyPages.checker] },
        ]}
      />
      <CtaBand />
    </>
  );
}
