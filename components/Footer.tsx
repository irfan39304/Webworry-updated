import Link from "next/link";
import { caseStudies } from "@/lib/work";
import { Icon, WhatsAppIcon } from "./Icon";
import SocialIcon, { socialName } from "./SocialIcon";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import { site, whatsappLink } from "@/lib/site";

/** Short footer labels, so nothing wraps or gets cut off. */
const industryLabels: [string, string][] = [
  ["restaurants", "Restaurants & fast food"],
  ["startups", "Startups"],
  ["clinics", "Clinics & hospitals"],
  ["professional-services", "Lawyers & accountants"],
  ["online-stores", "Online stores"],
  ["salons", "Salons & barbers"],
  ["home-services", "Plumbers & contractors"],
  ["real-estate", "Real estate agents"],
  ["gyms-fitness", "Gyms & trainers"],
  ["photographers", "Photographers"],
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
            <li><WhatsAppIcon size={16} /> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
            <li><Icon name="clock" size={16} /> Replies within {site.replyTime}</li>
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
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`}>{serviceLabels[s.slug] ?? s.name}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="f2-col" aria-label="Websites by industry">
          <h2>Who we help</h2>
          <ul>
            {industryLabels.map(([slug, label]) => (
              <li key={slug}><Link href={`/websites-for/${slug}`}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="f2-col" aria-label="Company">
          <h2>Company</h2>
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
          <h2>Popular guides</h2>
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
