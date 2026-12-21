import type { Metadata } from "next";
import { ProofCheck } from "@/components/TrustProof";
import Link from "next/link";
import HeroDevices from "@/components/HeroDevices";
import SplitSection from "@/components/SplitSection";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import RelatedLinks from "@/components/RelatedLinks";
import { Trust } from "@/components/Sections";
import { Icon, type IconName } from "@/components/Icon";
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

const values: { icon: IconName; t: string; d: string }[] = [
  { icon: "target", t: "Clear scope", d: "We tell you what's included and what isn't before you pay, then deliver exactly that." },
  { icon: "zap", t: "Quality at a fair price", d: "Efficient process and focused packages let us price for small businesses without cutting corners." },
  { icon: "handshake", t: "Direct communication", d: "You talk to the people building your site, quickly, on the channel you prefer." },
  { icon: "trending", t: "Built to grow", d: "We start small and build on solid foundations, so you can scale when you're ready." },
];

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
            <span className="eyebrow">Our story</span>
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
              <li><b>$100</b><span>Starter website</span></li>
              <li><b>5–7</b><span>days, typical build</span></li>
              <li><b>24h</b><span>reply on weekdays</span></li>
              <li><b>100%</b><span>yours to keep</span></li>
            </ul>
          </div>
        </div>
      </section>

      <SplitSection kind="professional-services" photo="site/story-design" tone="color" flip eyebrow="How we work" title={<>Clear scope. <span className="grad">Fixed prices.</span></>} badge="A studio built around clarity" points={["Written scope and fixed price before you pay", "Modern, fast, search-friendly builds", "Real people replying within 24 hours"]}>
        <p>We keep the process simple so a small business never feels lost: choose a design, agree the scope, review the work, launch.</p>
      </SplitSection>

      <section className="sec sec-alt" aria-labelledby="values-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">What we stand for</span>
            <h2 id="values-title">Principles we <span className="grad">build by.</span></h2>
          </div>
          <div className="why-grid four">
            {values.map((v, i) => (
              <article className="card" key={v.t} data-reveal data-spot style={d(i * 0.08)}>
                <span className="icon-box"><Icon name={v.icon} size={22} /></span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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
