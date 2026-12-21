/** Shapes shared by the audit API (/api/check) and the report UI. Type-only: safe to import in client code. */

export type Cat = "speed" | "seo" | "mobile" | "security" | "business" | "content";
export type Status = "pass" | "warn" | "fail" | "info";
export type Impact = "high" | "medium" | "low";

export type Check = {
  id: string;
  cat: Cat;
  status: Status;
  impact: Impact;
  title: string;
  /** What we found, in plain English. */
  found: string;
  /** Why it matters to a business owner. */
  why: string;
  /** How to fix it (only for warn/fail). */
  fix?: string;
  /** Optional evidence list (URLs, values). */
  items?: string[];
};

export type Report = {
  url: string;
  host: string;
  checkedAt: string;
  title: string;
  overall: number;
  grade: string;
  scores: Record<Cat, number>;
  counts: { pass: number; warn: number; fail: number; total: number };
  checks: Check[];
  tech: { name: string; kind: string }[];
  serp: { title: string; url: string; desc: string; titleCut: boolean; descCut: boolean };
  social: { title: string; desc: string; image: string; site: string };
  headings: { level: number; text: string }[];
  timing: { ttfb: number; download: number; redirects: string[] };
  resources: { kind: string; count: number; bytes: number }[];
  weight: number;
  thirdParties: string[];
  images: { src: string; bytes: number; alt: string | null; format: string }[];
  imageCount: number;
  links: { internal: number; external: number; checked: number; broken: { url: string; status: string }[] };
  security: { headers: { name: string; label: string; value: string | null }[]; ssl: { valid: boolean; issuer: string; validTo: string; daysLeft: number; protocol: string } | null };
  content: { words: number; readingEase: number | null; readingLabel: string; sentences: number; topWords: { word: string; count: number }[] };
  business: { phones: string[]; emails: string[]; socials: string[]; ctas: string[]; address: string | null; hasMap: boolean; analytics: string[] };
  schemaTypes: string[];
  google: { score: number; lcp?: string; tbt?: string; cls?: string; fcp?: string; si?: string; shot?: string } | null;
};

export const CAT_INFO: Record<Cat, { label: string; plain: string }> = {
  speed: { label: "Speed", plain: "How fast the server answers, how heavy the page is and what slows it down. Slow sites lose visitors before they see anything." },
  seo: { label: "SEO", plain: "Whether Google can find, read and list your pages properly, and how good they look in search results." },
  mobile: { label: "Mobile & accessibility", plain: "Whether the site works well on phones and for everyone, including people using screen readers." },
  security: { label: "Security", plain: "HTTPS, your SSL certificate, security headers and outdated software. Browsers warn visitors about insecure sites." },
  business: { label: "Leads & local", plain: "Whether visitors can easily contact you, find you and trust you: phone, address, calls to action, analytics." },
  content: { label: "Content", plain: "How much useful text the page has, how easy it is to read, and whether it looks finished and professional." },
};

export const CATS = Object.keys(CAT_INFO) as Cat[];
