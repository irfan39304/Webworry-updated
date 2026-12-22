import Link from "next/link";
import { caseStudies } from "@/lib/work";
import { Icon } from "./Icon";
import SocialIcon, { socialName } from "./SocialIcon";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import { site, whatsappLink } from "@/lib/site";

/** Short footer labels, so nothing wraps or gets cut off. */
const industryLabels: [string, string][] = [
  ["restaurants", "Restaurants & cafés"],
  ["salons", "Salons & barbers"],
  ["home-services", "Plumbers & contractors"],
  ["real-estate", "Real estate agents"],
  ["gyms-fitness", "Gyms & trainers"],
  ["clinics", "Dentists & clinics"],
  ["photographers", "Photographers"],
  ["online-stores", "Online stores"],
  ["startups", "Startups"],
  ["professional-services", "Lawyers & accountants"],
];

const guideLabels: [string, string][] = [
  ["how-much-does-a-website-cost", "How much a website costs"],
  ["what-does-a-100-dollar-website-include", "What $100 gets you"],
  ["cheap-website-design", "Cheap web design, explained"],
  ["wix-vs-hiring-a-web-designer", "Wix vs hiring a designer"],
  ["local-seo-checklist-small-business-website", "Local SEO checklist"],
  ["get-your-business-on-google-maps", "Get on Google Maps"],
];

const serviceLabels: Record<string, string> = {
  "seo-services": "SEO-friendly websites",
  "ecommerce-development": "Online stores",
};

export default function Footer() {
  const guides = guideLabels.filter(([slug]) => posts.some((p) => p.slug === slug));
  return (
    <footer className="footer f2">
      {/* Closing call to action */}
      <div className="wrap">
        <div className="f2-cta">
          <div>
            <h2>Ready for a website that brings in customers?</h2>
            <p>Fixed price from ${site.startingPrice}. Live in about a week. Yours to keep.</p>
          </div>
          <div className="f2-cta-btns">
            <Link className="btn btn-lime" href="/contact" data-plan="starter">
              Get my ${site.startingPrice} website <Icon name="arrow-up-right" size={16} />
            </Link>
            <a className="btn btn-ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="message" size={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="wrap f2-grid">
        <div className="f2-brand">
          <Link href="/" className="brand" aria-label="WebWorry home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo" src="/logo-mark-80.webp" alt="" width={40} height={40} />
            <span className="brand-name">WebWorry</span>
          </Link>
          <p>Websites for small businesses and startups, from ${site.startingPrice}. Designed, built and launched for you.</p>
          <ul className="f2-contact">
            <li><Icon name="mail" size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Icon name="message" size={16} /> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
            <li><Icon name="clock" size={16} /> Replies within {site.replyTime}</li>
          </ul>
          <ul className="f2-chips" aria-label="Why WebWorry">
            <li><Icon name="check" size={13} /> Fixed price</li>
            <li><Icon name="check" size={13} /> You own it</li>
            <li><Icon name="check" size={13} /> Prices in USD</li>
          </ul>
          {site.socials.length > 0 && (
            <ul className="f2-social" aria-label="Follow WebWorry">
              {site.socials.map((u) => (
                <li key={u}>
                  <a href={u} target="_blank" rel="noopener noreferrer me">
                    <SocialIcon url={u} /> {socialName(u)}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="f2-col" aria-label="Services">
          <h3>Services</h3>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`}>{serviceLabels[s.slug] ?? s.name}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="f2-col" aria-label="Websites by industry">
          <h3>Who we help</h3>
          <ul>
            {industryLabels.map(([slug, label]) => (
              <li key={slug}><Link href={`/websites-for/${slug}`}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="f2-col" aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/100-dollar-website">The $100 website</Link></li>
            <li><Link href="/designs">Website themes</Link></li>
            <li><Link href="/free-website-checker">Free website checker</Link></li>
            <li><Link href="/compare">Us vs Wix &amp; builders</Link></li>
            <li><Link href="/website-design-usa">For US businesses</Link></li>
            <li><Link href="/about">About us</Link></li>
            {caseStudies.length > 0 && <li><Link href="/work">Our work</Link></li>}
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav className="f2-col" aria-label="Guides">
          <h3>Popular guides</h3>
          <ul>
            {guides.map(([slug, label]) => (
              <li key={slug}><Link href={`/blog/${slug}`}>{label}</Link></li>
            ))}
            <li><Link className="f2-more" href="/blog">All guides <Icon name="arrow" size={14} /></Link></li>
          </ul>
        </nav>
      </div>

      <div className="wrap f2-bottom">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </nav>
      </div>
    </footer>
  );
}
