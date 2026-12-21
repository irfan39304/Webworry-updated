import Link from "next/link";

/** Hero showcase: four website previews in two staggered rows, plus an "Explore website designs" pill. */
const top = [
  { src: "/images/architecture.webp", alt: "Architecture studio website design", href: "/designs/haven-realty", cls: "" },
  { src: "/images/dental.webp", alt: "Dental clinic website design", href: "/designs/carewell", cls: " dental-card" },
];
const bottom = [
  { src: "/images/restaurant.webp", alt: "Restaurant website design", href: "/designs/savor", cls: "" },
  { src: "/images/ecommerce.webp", alt: "Online store website design", href: "/designs/shoply", cls: "" },
];

function Card({ src, alt, href, cls }: { src: string; alt: string; href: string; cls: string }) {
  return (
    <Link href={href} className={`portfolio-card${cls}`}>
      <div className="browser-header" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={836} height={470} loading="eager" decoding="async" />
    </Link>
  );
}

export default function HeroCollage() {
  return (
    <div className="portfolio-showcase">
      <div className="portfolio-row portfolio-row-top">
        {top.map((c) => (
          <Card key={c.src} {...c} />
        ))}
      </div>
      <div className="portfolio-row portfolio-row-bottom">
        {bottom.map((c) => (
          <Card key={c.src} {...c} />
        ))}
      </div>
      <Link href="/designs" className="explore-button">
        Explore website designs ↗
      </Link>
    </div>
  );
}
