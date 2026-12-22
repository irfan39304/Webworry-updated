import Image from "next/image";
import Link from "next/link";
import { designs, getDesign } from "@/lib/designs";

/** Four themes the hero doesn't show, as tall page pictures. Retake public/images/theme-shelf/<slug>.webp if a theme's look changes. */
const row = ["haven-realty", "luxe-cuts", "greenleaf", "pulse-fitness"].map(getDesign).filter((d): d is (typeof designs)[number] => !!d);

export default function ThemeRow() {
  return (
    <section className="sec" id="themes" aria-labelledby="themes-title">
      <div className="wrap">
        <div className="head head-row" data-reveal>
          <div>
            <h2 id="themes-title">{designs.length} designs to start from</h2>
            <p className="lead">We put in your logo, photos, colors and words. If none of them fit, we draw a new one for you, also from $100.</p>
          </div>
          <Link className="btn btn-ghost" href="/designs">See all {designs.length} themes</Link>
        </div>
        <ul className="trow">
          {row.map((ds) => (
            <li key={ds.slug}>
              <Link href={`/designs/${ds.slug}`} prefetch={false}>
                <span className="trow-pic">
                  <Image src={`/images/theme-shelf/${ds.slug}.webp`} alt="" width={720} height={1080} sizes="(max-width: 700px) 62vw, 300px" />
                </span>
                <b>{ds.name}</b>
                <span>{ds.category}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
