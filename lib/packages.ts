export type Pkg = {
  id: "starter" | "business" | "growth";
  name: string;
  price: number;
  /** most pages this package covers; the price calculator and page text read it from here */
  maxPages: number;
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
    maxPages: 5,
    label: "Start here",
    blurb: "A clean, credible website that gets your business online and easy to find.",
    features: [
      "Up to 5 pages (for example Home, About, Services, Gallery, Contact)",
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
    price: 249,
    maxPages: 12,
    label: "More room to grow",
    blurb: "A fuller online presence for businesses that want to look established and rank.",
    features: [
      "Up to 12 pages",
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
    price: 499,
    maxPages: 30,
    label: "Go bigger",
    blurb: "For brands that need more pages, more features and a performance-focused build.",
    features: [
      "Up to 30 pages",
      "Advanced sections & custom features",
      "Expanded functionality & integrations",
      "Performance-focused build",
      "Priority support during the project",
      "3 revision rounds",
    ],
    cta: "Choose Growth",
  },
];

/** What the quote form, the enquiry email and WhatsApp messages call each choice. */
export const planLabels: Record<string, string> = {
  ...Object.fromEntries(packages.map((p) => [p.id, `${p.name}, from $${p.price}`])),
  custom: "Custom project, fixed quote",
  changes: "Changes to my current website",
  "not-sure": "Not sure yet",
};
