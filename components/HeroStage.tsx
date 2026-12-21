import Image from "next/image";
import Link from "next/link";

/**
 * Hero visual, made only from real WebWorry themes, so every picture matches the page it opens.
 *  - wide screens: two browser windows with a phone in front
 *  - phones: a fan of three phones, shown right under the headline
 * The pictures are screenshots of the live previews on /designs/<slug>. Retake them if a theme's look changes.
 */
type Shot = { slug: string; label: string; alt: string };

const browsers: (Shot & { cls: string })[] = [
  { slug: "carewell", label: "Dental & clinic", alt: "CareWell dental clinic website theme on desktop", cls: "hs-back" },
  { slug: "haven-realty", label: "Real estate", alt: "Haven real estate website theme on desktop", cls: "hs-front" },
];
const phones: (Shot & { cls: string })[] = [
  { slug: "savor", label: "Restaurant", alt: "Savor restaurant website theme on a phone", cls: "hs-left" },
  { slug: "pulse-fitness", label: "Gym & fitness", alt: "Pulse gym website theme on a phone", cls: "hs-right" },
  { slug: "shoply", label: "Online store", alt: "Bloom online store website theme on a phone", cls: "hs-mid" },
];

/* "1px" where a picture is hidden: the browser then picks the tiniest file instead of downloading the full one. */
const BROWSER_SIZES = "(max-width: 700px) 1px, (max-width: 1020px) 80vw, (max-width: 1500px) 48vw, 760px";
const MID_SIZES = "(max-width: 700px) 42vw, 190px";
const SIDE_SIZES = "(max-width: 700px) 36vw, 1px";

export default function HeroStage() {
  return (
    <div className="hs">
      {browsers.map((b) => (
        <Link key={b.slug} href={`/designs/${b.slug}`} className={`hs-browser ${b.cls}`}>
          <span className="hs-bar" aria-hidden="true">
            <i /><i /><i />
            <em>{b.label} theme</em>
          </span>
          <Image src={`/images/hero/${b.slug}-desktop.webp`} alt={b.alt} width={1736} height={936} sizes={BROWSER_SIZES} loading="eager" />
        </Link>
      ))}
      {phones.map((p) => (
        <Link key={p.slug} href={`/designs/${p.slug}`} className={`hs-phone ${p.cls}`}>
          <Image src={`/images/hero/${p.slug}-phone.webp`} alt={p.alt} width={480} height={914} sizes={p.cls === "hs-mid" ? MID_SIZES : SIDE_SIZES} loading="eager" />
        </Link>
      ))}
    </div>
  );
}
