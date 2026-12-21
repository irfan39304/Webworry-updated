import { site } from "./site";
import type { IconName } from "@/components/Icon";

export type Pkg = {
  id: "starter" | "business" | "growth";
  name: string;
  price: number;
  label: string;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
  badge?: string;
};

export const packages: Pkg[] = [
  {
    id: "starter",
    name: "Starter",
    price: 100,
    label: "Start here",
    blurb: "A clean, credible website that gets your business online and easy to find.",
    features: [
      "Up to 3 pages (Home, Services, Contact)",
      "Pick any of our ready-made themes",
      "Mobile-friendly responsive design",
      "Contact form + WhatsApp button",
      "Basic on-page SEO (titles, meta, headings)",
      "Fast-loading, SSL-ready build",
      "1 revision round",
    ],
    cta: "Choose Starter",
  },
  {
    id: "business",
    name: "Business",
    price: 199,
    label: "More room to grow",
    blurb: "A fuller online presence for businesses that want to look established and rank.",
    features: [
      "Up to 8 pages",
      "Tailored page layouts & animations",
      "Maps, gallery & social integrations",
      "SEO foundations (sitemap, metadata, schema)",
      "Speed optimization",
      "2 revision rounds",
    ],
    cta: "Choose Business",
    featured: true,
    badge: "Best value",
  },
  {
    id: "growth",
    name: "Growth",
    price: 349,
    label: "Go bigger",
    blurb: "For brands that need more pages, more features and a performance-focused build.",
    features: [
      "Up to 12 pages",
      "Advanced sections & custom features",
      "Expanded functionality & integrations",
      "Performance-focused build",
      "Priority support during the project",
      "3 revision rounds",
    ],
    cta: "Choose Growth",
  },
];

/**
 * Market comparison (home page + /pricing). Ranges are typical 2026 published figures and vary by provider.
 * Re-check the sources once a year and bump `marketCheckedOn`.
 */
export const marketCheckedOn = "December 2026";
export const marketCols = ["DIY website builder", "Freelancer", "Typical agency", "WebWorry"] as const;
export const marketRows: { label: string; v: [string, string, string, string] }[] = [
  { label: "Upfront cost", v: ["$0 + about $4–$40/month plan", "About $300–$3,000", "About $2,500–$10,000+", "$100 fixed (Starter)"] },
  { label: "Who does the work", v: ["You do", "One person; quality varies", "Team + account managers", "Our designers & developers, direct contact"] },
  { label: "Time to launch", v: ["Your evenings and weekends", "Varies by availability", "Weeks to months", `Typically ${site.turnaround}`] },
  { label: "Professional design", v: ["A template you adapt yourself", "Depends on the person", "Yes", "Yes: 12 designs, tailored to your brand"] },
  { label: "SEO foundations", v: ["Basic, set up by you", "Often extra", "Usually; often billed extra", "Built in: metadata, sitemap, schema"] },
  { label: "Who owns the site", v: ["Tied to the builder's platform", "Check the contract", "Check the contract", "You, agreed in writing"] },
  { label: "Ongoing lock-in", v: ["Monthly subscription", "Sometimes", "Often a retainer", "No WebWorry subscription"] },
];
export const marketSources: { name: string; url: string }[] = [
  { name: "ManyPixels", url: "https://www.manypixels.co/blog/web-design/website-design-packages" },
  { name: "UENI", url: "https://ueni.com/blog/affordable-website-design/" },
  { name: "Fit Small Business", url: "https://fitsmallbusiness.com/cheap-website-builder/" },
  { name: "Clutch (US web developers)", url: "https://clutch.co/us/web-developers" },
];

export const steps:{ n: string; title: string; text: string; icon: IconName }[] = [
  { n: "01", title: "Pick a theme", text: "Browse our premium themes and choose the style that suits your business, or tell us you want something custom.", icon: "palette" },
  { n: "02", title: "Get a clear quote", text: "Message us on WhatsApp or the form. You receive a written scope and fixed price that spells out what's included.", icon: "file" },
  { n: "03", title: "We build it", text: "We adapt the design with your brand, content and photos, then test it across phones, tablets and desktops.", icon: "code" },
  { n: "04", title: "Review & launch", text: "You review, request changes (revisions included), then we launch and hand over everything as agreed.", icon: "rocket" },
];

export const trustItems: { icon: IconName; title: string; text: string }[] = [
  { icon: "wallet", title: "Fixed price, in writing", text: "Your quote lists what's included and what it costs. The final invoice matches it." },
  { icon: "handshake", title: "Clear ownership & handover", text: "Access and deliverables are agreed in writing before launch, so you're never left guessing." },
  { icon: "headphones", title: "Real people, fast replies", text: `Message us on WhatsApp or email and talk directly to the team. Target reply: within ${site.replyTime}.` },
  { icon: "smartphone", title: "Mobile-first & fast", text: "Responsive on every screen and built to load quickly, the way customers and Google expect." },
  { icon: "search", title: "SEO-ready from day one", text: "Semantic structure, metadata and crawlable pages are part of the build, not an expensive add-on." },
  { icon: "refresh", title: "Revisions included", text: "Every package includes defined revision rounds so the finished site feels right." },
];

/** "The WebWorry Promise": edit these so they match what you really commit to. */
export const promise: { icon: IconName; t: string; d: string }[] = [
  { icon: "file", t: "Written quote first", d: "You see the full scope and price before you pay for anything." },
  { icon: "thumbs", t: "Review before launch", d: "You approve the finished site, with revision rounds included in your package." },
  { icon: "lock", t: "You own your website", d: "Design, content and handover are agreed in writing. No lock-in." },
  { icon: "globe", t: "Upfront about who we are", d: "An independent studio based in Pakistan, serving US and worldwide clients remotely, pricing in USD." },
];

export const techStack = ["Next.js", "React", "TypeScript", "Node.js", "Vercel", "Stripe", "PayPal", "Google Search Console", "Schema.org"];

export type Testimonial = { quote: string; name: string; role: string; sample?: boolean };

/**
 * Add REAL client reviews here and the testimonials section appears automatically.
 * Never publish invented reviews: in the USA this violates the FTC's 2024 rule on fake reviews.
 */
export const testimonials: Testimonial[] = [];

/**
 * Layout preview ONLY. Visible when running locally with NEXT_PUBLIC_SAMPLE_REVIEWS=1 and
 * hard-disabled in production builds. Every card is stamped "SAMPLE — not a real customer".
 */
const sampleTestimonials: Testimonial[] = [
  { quote: "Sample review text showing how a customer testimonial will look on this page.", name: "Sample Customer", role: "Sample business · City, ST", sample: true },
  { quote: "Sample review text. Replace with a genuine client review once you have one.", name: "Sample Customer", role: "Sample business · City, ST", sample: true },
  { quote: "Sample review text for previewing spacing, stars and typography.", name: "Sample Customer", role: "Sample business · City, ST", sample: true },
];

export const showSampleReviews = process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_SAMPLE_REVIEWS === "1";
export const visibleTestimonials: Testimonial[] = testimonials.length ? testimonials : showSampleReviews ? sampleTestimonials : [];

export const faqs: { q: string; a: string }[] = [
  {
    q: "How much does a website cost with WebWorry?",
    a: "Our website packages start at $100 for the Starter package (up to 3 pages), $199 for Business (up to 8 pages) and $349 for Growth (up to 12 pages). Final scope, content, integrations, domain and hosting are confirmed in a written quote before any work begins.",
  },
  {
    q: "Is a $100 website really professional?",
    a: "Yes. The Starter package is deliberately focused: a clean, responsive, fast-loading 3-page site built from one of our ready-made themes, with a contact form, WhatsApp button and basic on-page SEO. We keep the price low by keeping the scope tight and the process efficient, not by cutting corners on quality.",
  },
  {
    q: "How does WebWorry compare with Wix, a freelancer or an agency?",
    a: "DIY builders like Wix or Squarespace cost roughly $4–$40 a month, but you design and maintain the site yourself and it stays tied to their platform. Freelancers typically charge about $300–$3,000 and quality varies by person, while agencies usually start around $2,500–$10,000+. WebWorry builds a professionally designed, SEO-ready site for a fixed $100 (Starter), typically live in 5–7 days, and you own it.",
  },
  {
    q: "Can I choose my website design?",
    a: "Yes. Browse our design gallery, pick the direction you like, and we'll adapt it with your logo, colors, content and photos. If none fit, tell us and we'll quote a custom design.",
  },
  {
    q: "Are you a US company? Where are you based?",
    a: "We're an independent web development studio based in Pakistan, serving businesses across the USA and worldwide. We work remotely, price in US dollars and schedule calls around US business hours.",
  },
  {
    q: "What is included in the $100 Starter website?",
    a: "Up to three pages (for example Home, Services and Contact), your choice of our ready-made themes, mobile-friendly responsive design, a contact form with a WhatsApp button, basic on-page SEO (titles, meta descriptions and headings), a fast-loading SSL-ready build and one revision round.",
  },
  {
    q: "Are domain name and hosting included?",
    a: "Domain registration and hosting are separate unless your written quote says otherwise. You can use your own hosting or ask us about options. We'll explain the costs clearly upfront.",
  },
  {
    q: "How long does it take to build my website?",
    a: `Most Starter websites are typically completed in ${site.turnaround}, depending on how quickly you provide content and feedback. Larger packages take longer; we confirm a realistic timeline after reviewing your requirements.`,
  },
  {
    q: "Will my website show up on Google?",
    a: "We build in SEO foundations (crawlable pages, clean headings, metadata, mobile layouts and fast loading), which gives Google what it needs to understand your site. Rankings also depend on competition, content and authority, so no one can honestly guarantee a #1 position.",
  },
  {
    q: "How do payments work?",
    a: "Accepted payment methods and the payment schedule are confirmed in your written quote before work begins, so you know exactly what you're paying and when.",
  },
  {
    q: "Do you build custom software and online stores?",
    a: "Yes. Custom software, web apps, e-commerce and integrations are available. They're scoped individually, so message us what you need and we'll recommend the right approach with a clear quote.",
  },
];

/** Seal badges under the home hero. Each one is a promise the site already makes elsewhere: keep them true. */
export const seals: { icon: IconName; v: string; t: string; d: string }[] = [
  { icon: "wallet", v: "$100", t: "Fixed price", d: "Written quote before you pay" },
  { icon: "lock", v: "100%", t: "Yours to keep", d: "You own the site & content" },
  { icon: "headphones", v: "24h", t: "Real replies", d: "From the people building it" },
  { icon: "rocket", v: "5–7", t: "Days to launch", d: "Typical Starter build" },
  { icon: "refresh", v: "0", t: "Subscriptions", d: "No WebWorry lock-in" },
  { icon: "shield", v: "SSL", t: "Secure by default", d: "HTTPS-ready on every site" },
];

/** "Check us yourself": verifiable proof instead of reviews we don't have yet. */
export const proofChecks: { icon: IconName; t: string; d: string; cta: string; href: string; external?: boolean }[] = [
  { icon: "gauge", t: "Test our speed", d: "Run this website through Google's own PageSpeed test. A fast site is what we build for you.", cta: "Run Google PageSpeed", href: `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(site.url)}`, external: true },
  { icon: "smartphone", t: "Try every theme live", d: "All 12 themes are working demos. Open them on your phone and click around before you decide.", cta: "Open the themes", href: "/designs" },
  { icon: "file", t: "Read the fine print", d: "What's included in $100, what isn't, and who owns what. All of it on one page.", cta: "See what $100 includes", href: "/100-dollar-website" },
  { icon: "message", t: "Talk to us first", d: "Ask anything on WhatsApp. Getting a quote is free and you don't pay until you agree to it in writing.", cta: "Chat on WhatsApp", href: "whatsapp" },
];