/**
 * Client case studies.
 *
 * ONLY add real projects here, with the client's written permission to show their name, photos, results and quote.
 * Every number in `results` must be something you can prove (analytics, call logs, the client's own figures).
 *
 * While `caseStudies` is empty, the home-page "Our work" section, the footer link and /work in the sitemap stay hidden.
 * You can preview the layout at /work/example (noindex, not linked anywhere, clearly labelled as an example).
 *
 * Photos: put them in public/images/work/<slug>/ (hero.webp, before.webp, after.webp, 1.webp, 2.webp…).
 */
export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  /** live website, if the client is happy for you to link it */
  url?: string;
  /** one-line summary for cards and the meta description */
  summary: string;
  /** ISO date the site launched */
  launched: string;
  timeline: string;
  services: string[];
  /** theme it started from, if any (shows a live preview) */
  themeSlug?: string;
  hero: { src: string; alt: string };
  /** screenshots of the old and new site for the drag slider */
  beforeAfter?: { before: string; after: string };
  challenge: string[];
  approach: string[];
  results?: { value: string; label: string }[];
  gallery?: { src: string; alt: string }[];
  quote?: { text: string; name: string; role: string; photo?: string };
};

export const caseStudies: CaseStudy[] = [];

/** Layout preview only. Fictional business, made-up numbers. Never listed, never indexed. */
export const exampleStudy: CaseStudy = {
  slug: "example",
  client: "Northside Pros (example)",
  industry: "Home services",
  location: "Columbus, OH",
  summary: "How a family plumbing business replaced a dated site with a fast, mobile-first website built to get calls.",
  launched: "2026-11-02",
  timeline: "6 days",
  services: ["Website design", "Local SEO setup", "Google Business Profile tips"],
  themeSlug: "fixit-pro",
  hero: { src: "/images/themes/fixit-pro/hero.webp", alt: "Tradesperson using a power saw on a job site" },
  challenge: [
    "The old website was built years ago, didn't work properly on phones and hid the phone number on a separate page. Most visitors left without calling.",
    "The owner wanted something professional that showed licenses, insurance and real jobs, without paying agency prices.",
  ],
  approach: [
    "Started from the FixIt Pro theme and adapted colors, photos and copy to the brand",
    "Put a tap-to-call button and the service area at the very top of every page",
    "Added license, insurance and guarantee badges next to the main headline",
    "Wrote a page for each main service, with town names for local search",
    "Set up Google Search Console, a sitemap and fast-loading images",
  ],
  results: [
    { value: "2.1s", label: "mobile load time (was 9s)" },
    { value: "3×", label: "more calls from the website" },
    { value: "Top 3", label: "Google Maps for 'plumber near me'" },
  ],
  gallery: [
    { src: "/images/themes/fixit-pro/1.webp", alt: "Plumber fixing a pipe under a sink" },
    { src: "/images/themes/fixit-pro/2.webp", alt: "Newly installed modern bathroom" },
    { src: "/images/themes/fixit-pro/3.webp", alt: "Finished kitchen with new fixtures" },
  ],
  quote: {
    text: "We finally have a website we're proud to send people to. The phone started ringing the week it went live.",
    name: "Sample Owner",
    role: "Owner, Northside Pros (example)",
    photo: "/images/people/a2.webp",
  },
};

export const getStudy = (slug: string) =>
  slug === exampleStudy.slug ? exampleStudy : caseStudies.find((c) => c.slug === slug);
