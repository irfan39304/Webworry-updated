import Link from "next/link";
import { Icon } from "./Icon";
import { packages } from "@/lib/packages";

/** For the two visitors the packages don't fit: people who already have a website, and big projects. */
export default function OtherProjects() {
  return (
    <section className="sec op-sec" aria-labelledby="op-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="op-title">Already have a website, or planning something big?</h2>
        </div>
        <div className="op-grid">
          <div data-reveal>
            <h3>Change the website you have</h3>
            <p>Small fixes, new pages, a faster site or a full redesign. Send us the link and we&apos;ll reply with what we&apos;d change and what it costs.</p>
            <div className="hero-cta">
              <a className="btn btn-lime" href="#contact" data-plan="changes" data-brief={"My current website: \nWhat I'd like to change: "}>
                Ask for changes <Icon name="arrow-up-right" size={16} />
              </a>
              <Link className="btn btn-ghost" href="/free-website-checker">Check my website free</Link>
            </div>
          </div>
          <div data-reveal>
            <h3>Plan a bigger project</h3>
            <p>Hospitals, restaurant chains, large online stores, custom software and anything over {packages[2].maxPages} pages. Tell us what you need and get a page plan with one fixed price.</p>
            <div className="hero-cta">
              <a className="btn btn-lime" href="#contact" data-plan="custom">
                Get a custom quote <Icon name="arrow-up-right" size={16} />
              </a>
              <Link className="btn btn-ghost" href="/services">See what we build</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
