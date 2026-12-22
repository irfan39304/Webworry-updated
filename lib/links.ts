import { designs } from "./designs";
import { industries } from "./industries";
import { posts } from "./posts";
import { services } from "./services";

export type LinkItem = { href: string; title: string; text?: string };
export type LinkGroup = { heading: string; items: LinkItem[] };

export const serviceLink = (slug: string): LinkItem | null => {
  const s = services.find((x) => x.slug === slug);
  return s ? { href: `/services/${s.slug}`, title: s.name, text: s.short } : null;
};
export const industryLink = (slug: string): LinkItem | null => {
  const i = industries.find((x) => x.slug === slug);
  return i ? { href: `/websites-for/${i.slug}`, title: `Websites for ${i.name}`, text: i.short } : null;
};
export const postLink = (slug: string): LinkItem | null => {
  const p = posts.find((x) => x.slug === slug);
  return p ? { href: `/blog/${p.slug}`, title: p.title, text: p.description } : null;
};
export const designLink = (slug: string): LinkItem | null => {
  const d = designs.find((x) => x.slug === slug);
  return d ? { href: `/designs/${d.slug}`, title: `${d.name} theme`, text: d.tagline } : null;
};

/** Key pages that most visitors need at some point. Linked from page bodies so they aren't footer-only. */
export const keyPages = {
  pricing: { href: "/pricing", title: "Pricing & packages", text: "Starter $100, Business $249, Growth $499. Fixed prices, agreed in writing." },
  hundred: { href: "/100-dollar-website", title: "What the $100 website includes", text: "Exactly what you get, what costs extra and who it's for." },
  compare: { href: "/compare", title: "WebWorry vs Wix, Squarespace & WordPress", text: "Side-by-side costs over 3 years and when a builder is the better fit." },
  checker: { href: "/free-website-checker", title: "Free website checker", text: "A free 70+ point audit of your site's speed, SEO, mobile and security." },
  about: { href: "/about", title: "About WebWorry", text: "Who we are, how we work and why our prices are fixed." },
  usa: { href: "/website-design-usa", title: "Web design for US businesses", text: "How we work with US clients across every time zone." },
  themes: { href: "/designs", title: "Browse all 12 themes", text: "Complete homepage designs for every kind of business." },
} satisfies Record<string, LinkItem>;
const page = keyPages;

const compact = (arr: (LinkItem | null | undefined)[]) => arr.filter((x): x is LinkItem => Boolean(x));
/** Take `n` items starting after index `i`, wrapping around, so every item gets linked evenly. */
const rotate = <T,>(arr: T[], i: number, n: number) => Array.from({ length: Math.min(n, arr.length) }, (_, k) => arr[(i + k) % arr.length]);

/** Services that matter most to each industry (keeps links relevant and spread across all services). */
const industryServices: Record<string, string[]> = {
  restaurants: ["website-design", "seo-services", "landing-page-design"],
  salons: ["website-design", "seo-services", "website-redesign"],
  "home-services": ["website-design", "seo-services", "website-redesign"],
  "real-estate": ["website-design", "seo-services", "web-development"],
  "gyms-fitness": ["website-design", "landing-page-design", "seo-services"],
  clinics: ["website-design", "seo-services", "website-redesign"],
  photographers: ["website-design", "ecommerce-development", "website-redesign"],
  "online-stores": ["ecommerce-development", "seo-services", "website-design"],
  startups: ["landing-page-design", "web-app-development", "software-development"],
  "professional-services": ["website-design", "seo-services", "web-development"],
};

/** Guides most useful for each industry. */
const industryPosts: Record<string, string[]> = {
  restaurants: ["restaurant-website-cost", "local-seo-checklist-small-business-website"],
  salons: ["salon-website-cost", "local-seo-checklist-small-business-website"],
  "home-services": ["plumber-contractor-website-cost", "get-your-business-on-google-maps"],
  "real-estate": ["real-estate-agent-website-cost", "how-to-choose-a-web-developer"],
  "gyms-fitness": ["gym-website-cost", "do-small-businesses-need-a-website"],
  clinics: ["dental-website-cost", "website-accessibility-ada-small-business"],
  photographers: ["cheap-website-design", "get-your-business-on-google-maps"],
  "online-stores": ["online-store-website-cost", "website-launch-checklist"],
  startups: ["cheap-website-design", "web-development-vs-web-design"],
  "professional-services": ["wix-vs-hiring-a-web-designer", "how-to-choose-a-web-developer"],
};

/** "Next steps" link for each service. */
const serviceNext: Record<string, LinkItem[]> = {
  "web-development": [page.pricing, page.compare],
  "website-design": [page.themes, page.compare],
  "software-development": [page.about, page.usa],
  "web-app-development": [page.about, page.usa],
  "ecommerce-development": [page.pricing, page.compare],
  "website-redesign": [page.checker, page.pricing],
  "seo-services": [page.checker, page.hundred],
  "landing-page-design": [page.pricing, page.themes],
};

/** "Next steps" for each blog post. */
const postNext: Record<string, (LinkItem | null)[]> = {
  "get-your-business-on-google-maps": [page.checker, page.hundred],
  "online-store-website-cost": [industryLink("online-stores"), page.pricing],
  "website-accessibility-ada-small-business": [page.checker, page.pricing],
  "how-much-does-a-website-cost": [page.pricing, page.compare],
  "what-does-a-100-dollar-website-include": [page.hundred, page.pricing],
  "web-development-vs-web-design": [page.about, page.compare],
  "local-seo-checklist-small-business-website": [page.checker, page.hundred],
  "do-small-businesses-need-a-website": [page.hundred, page.compare],
  "how-to-choose-a-web-developer": [page.about, page.usa],
  "website-launch-checklist": [page.checker, page.pricing],
  "restaurant-website-cost": [industryLink("restaurants"), page.pricing],
  "plumber-contractor-website-cost": [industryLink("home-services"), page.pricing],
  "salon-website-cost": [industryLink("salons"), page.pricing],
  "dental-website-cost": [industryLink("clinics"), page.pricing],
  "real-estate-agent-website-cost": [industryLink("real-estate"), page.pricing],
  "gym-website-cost": [industryLink("gyms-fitness"), page.pricing],
  "cheap-website-design": [page.hundred, page.pricing],
  "wix-vs-hiring-a-web-designer": [page.compare, page.hundred],
};

/** Internal-link groups shown at the bottom of each page type (topic clusters). */
export function relatedForService(slug: string): LinkGroup[] {
  const s = services.find((x) => x.slug === slug)!;
  return [
    { heading: "Related services", items: compact(s.relatedServices.map(serviceLink)) },
    { heading: "Who we build for", items: compact(s.relatedIndustries.map(industryLink)) },
    { heading: "Guides & next steps", items: [...compact(s.relatedPosts.map(postLink)), ...(serviceNext[slug] ?? [page.pricing])].slice(0, 4) },
  ].filter((g) => g.items.length);
}

export function relatedForIndustry(slug: string): LinkGroup[] {
  const i = Math.max(0, industries.findIndex((x) => x.slug === slug));
  const own = designs.filter((d) => d.industry === slug);
  const others = designs.filter((d) => d.industry !== slug);
  const themes = [...own, ...rotate(others, i, 3 - Math.min(own.length, 2))].slice(0, 3);
  return [
    { heading: "Themes for you", items: compact(themes.map((d) => designLink(d.slug))) },
    { heading: "Services", items: compact((industryServices[slug] ?? ["website-design", "seo-services"]).map(serviceLink)) },
    { heading: "Guides & pricing", items: [...compact((industryPosts[slug] ?? []).map(postLink)), page.pricing] },
  ].filter((g) => g.items.length);
}

export function relatedForDesign(slug: string, industry: string): LinkGroup[] {
  const i = designs.findIndex((d) => d.slug === slug);
  const more = rotate(designs, i + 1, 3).filter((d) => d.slug !== slug);
  return [
    { heading: "Industry guide", items: compact([industryLink(industry), page.hundred]) },
    { heading: "Services", items: compact((industryServices[industry] ?? ["website-design", "seo-services"]).slice(0, 3).map(serviceLink)) },
    { heading: "More themes", items: compact(more.map((d) => designLink(d.slug))) },
  ].filter((g) => g.items.length);
}

export function relatedForPost(slug: string): LinkGroup[] {
  const p = posts.find((x) => x.slug === slug)!;
  const i = posts.findIndex((x) => x.slug === slug);
  return [
    { heading: "Services mentioned", items: compact(p.relatedServices.map(serviceLink)) },
    { heading: "Keep reading", items: [...compact(p.relatedPosts.map(postLink)), ...compact(postNext[slug] ?? [])].slice(0, 4) },
    { heading: "Pick a theme", items: compact(rotate(designs, i * 2, 2).map((d) => designLink(d.slug))) },
  ].filter((g) => g.items.length);
}
