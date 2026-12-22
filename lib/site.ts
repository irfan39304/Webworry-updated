/**
 * Single source of truth for business details.
 * Edit values here and they update across the whole site (header, footer,
 * schema markup, contact form, WhatsApp links, etc).
 */
export const site = {
  name: "WebWorry",
  url: "https://webworry.com",
  email: "hello@webworry.com",
  whatsapp: "12254835392", // digits only, international format
  phone: "+1 225 483 5392",
  telephone: "+12254835392",
  startingPrice: 100,
  /** Promises shown on the site. Only keep the ones you can honour. */
  /** Bump when you make meaningful content changes. Used for sitemap lastmod + "Last updated" labels. */
  lastUpdated: "2026-12-21",
  slogan: "Professional websites for startups and small businesses, from just $100",
  /** Add your real profile URLs (LinkedIn, Facebook, Instagram, X, GitHub, Clutch…). They feed Organization.sameAs schema. */
  socials: [
    "https://www.linkedin.com/company/web-worry/",
    "https://www.facebook.com/profile.php?id=61597768506061",
    "https://www.instagram.com/webw.orry/",
  ] as string[],
  replyTime: "24 hours",
  turnaround: "5–7 days",
  description:
    "WebWorry designs fast, mobile-friendly, SEO-ready websites for small businesses, startups and local shops. Professional website packages start at just $100.",
} as const;

export function whatsappLink(message = "Hi WebWorry, I'd like a website for my business.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
