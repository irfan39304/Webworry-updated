import Link from "next/link";

/** For the two visitors the packages don't fit: people who already have a website, and big projects. */
export default function OtherProjects() {
  return (
    <section className="sec sec-alt" aria-labelledby="op-title">
      <div className="wrap op">
        <h2 id="op-title" className="sr-only">Existing websites and bigger projects</h2>
        <div data-reveal>
          <h3>Already have a website?</h3>
          <p>We make small fixes, add pages, speed it up or redesign it. Send us the link and we&apos;ll reply with what we&apos;d change and what it costs.</p>
          <div className="op-act">
            <a className="btn btn-ghost" href="#contact" data-plan="changes" data-brief={"My current website: \nWhat I'd like to change: "}>Ask for changes</a>
            <Link className="link" href="/free-website-checker">Check my website free</Link>
          </div>
        </div>
        <div data-reveal>
          <h3>Planning something bigger?</h3>
          <p>Hospitals, restaurant chains, large online stores and custom software. Tell us what you need and get a page plan with one fixed price.</p>
          <div className="op-act">
            <a className="btn btn-ghost" href="#contact" data-plan="custom">Get a custom quote</a>
            <Link className="link" href="/services">See what we build</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
