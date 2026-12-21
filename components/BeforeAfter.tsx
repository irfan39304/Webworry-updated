import Link from "next/link";
import BaSlider from "./BaSlider";
import DesignPreview from "./DesignPreview";
import { Icon } from "./Icon";
import { getDesign } from "@/lib/designs";

/** A deliberately dated, made-up website for the "before" side. */
function OldSite() {
  return (
    <div className="old">
      <div className="old-top">
        <b>NORTHSIDE PROS</b>
        <span>Home | About Us | Services | Our Prices | Contact Us | Links</span>
      </div>
      <div className="old-body">
        <p className="old-h">~*~ Welcome To Our Website!!! ~*~</p>
        <p className="old-blink">*** NEW *** Now accepting all major credit cards *** NEW ***</p>
        <div className="old-cols">
          <div className="old-img">image.jpg</div>
          <div>
            <p>
              We are a family owned and operated company proudly serving the area for many many years. We offer a wide
              variety of services for residential and commercial customers. Please browse our website to learn more about
              us and our services. Thank you for visiting!!!
            </p>
            <p className="old-link">Click here for more information &gt;&gt;</p>
          </div>
        </div>
        <table className="old-table">
          <tbody>
            <tr><td>Plumbing</td><td>Call for price</td></tr>
            <tr><td>Repairs</td><td>Call for price</td></tr>
            <tr><td>Installs</td><td>Call for price</td></tr>
          </tbody>
        </table>
        <p className="old-small">Page under construction. Best viewed in Internet Explorer at 800x600.</p>
        <p className="old-small">You are visitor #004213 · Phone: see Contact Us page</p>
      </div>
    </div>
  );
}

/** Interactive before/after section: drag the handle to turn an outdated site into a WebWorry theme. */
export default function BeforeAfter() {
  const ds = getDesign("fixit-pro");
  if (!ds) return null;
  return (
    <section className="sec ba-sec" id="compare" aria-labelledby="ba-title">
      <div className="wrap">
        <div className="head center" data-reveal>
          <span className="eyebrow">Drag to see the difference</span>
          <h2 id="ba-title">
            Same business. <span className="grad">A website that wins the job.</span>
          </h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Customers judge you in seconds. Slide across to see how a dated site becomes a clear, trustworthy one that
            makes people call.
          </p>
        </div>
        <div className="ba-frame" data-reveal>
          <div className="bbar">
            <i /><i /><i />
            <span><Icon name="lock" size={11} /> yourbusiness.com</span>
            <em className="bsample">Sample site</em>
          </div>
          <BaSlider before={<OldSite />} after={<DesignPreview design={ds} />} />
        </div>
        <ul className="ba-points" data-reveal>
          <li><Icon name="phone" size={16} /> Phone number up front, one tap to call</li>
          <li><Icon name="shield" size={16} /> Trust badges and reviews where people look</li>
          <li><Icon name="smartphone" size={16} /> Built for phones first</li>
        </ul>
        <div className="center-cta" data-reveal>
          <Link className="btn btn-lime btn-lg" href="/designs/fixit-pro">
            Explore this theme <Icon name="arrow-up-right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
