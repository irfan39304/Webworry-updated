import {
  AppWindow,
  CalendarCheck,
  PencilRuler,
  Rocket,
  SearchCheck,
  ShoppingBag,
  Utensils,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  detail: string;
  points: string[];
  goodFor: string;
};

export const services: Service[] = [
  {
    slug: "business-websites",
    icon: AppWindow,
    title: "Business websites",
    summary:
      "Everything customers check before they call: what you do, where you are, how to reach you.",
    detail:
      "Most people look a business up before they visit or call. We build the pages that answer their questions quickly and give them an easy way to get in touch.",
    points: [
      "What you offer, in plain words",
      "Opening hours, location and directions",
      "Call, WhatsApp and contact buttons",
    ],
    goodFor: "Local shops, clinics, law firms, accountants and trades",
  },
  {
    slug: "online-stores",
    icon: ShoppingBag,
    title: "Online stores",
    summary: "Products, categories and a clear path from browsing to checkout.",
    detail:
      "Good photos, short descriptions and a cart that doesn’t get in the way. We organize your range so shoppers find the right product without hunting for it.",
    points: [
      "Product and category pages",
      "Cart and checkout",
      "Delivery and returns information",
    ],
    goodFor: "Clothing, cosmetics, jewelry, furniture and gift shops",
  },
  {
    slug: "bookings",
    icon: CalendarCheck,
    title: "Bookings and requests",
    summary: "Tables, appointments and quote requests sent straight to you.",
    detail:
      "Let people ask for a table, an appointment or a price while they’re already on your site, instead of hoping they remember to call you later.",
    points: [
      "Table and appointment requests",
      "Quote forms with the details you need",
      "A WhatsApp option for quick questions",
    ],
    goodFor: "Restaurants, salons, barbers, clinics and gyms",
  },
  {
    slug: "menus-and-catalogs",
    icon: Utensils,
    title: "Menus and catalogs",
    summary: "Dishes, products or price lists that read well on a phone.",
    detail:
      "No more pinching and zooming a PDF. Your menu or price list becomes a proper page that loads quickly and is easy to read with one hand.",
    points: [
      "Clear sections and prices",
      "Photos where they help",
      "Easy to share as a link",
    ],
    goodFor: "Restaurants, cafes, bakeries, food trucks and grocers",
  },
  {
    slug: "startup-launches",
    icon: Rocket,
    title: "Startup launches",
    summary: "A sharp first site that explains the idea and collects sign-ups.",
    detail:
      "Early visitors decide in seconds whether they understand you. We put the idea and the product on the first screen, with one clear thing to do next.",
    points: [
      "One clear message up front",
      "Your product shown, not just described",
      "Sign-up or demo request form",
    ],
    goodFor: "Founders, new products and first-time launches",
  },
  {
    slug: "redesigns",
    icon: PencilRuler,
    title: "Website redesigns",
    summary: "A new look and clearer structure for a site that has aged.",
    detail:
      "We keep what works, rewrite what doesn’t, and rebuild the design so it looks right on today’s phones and reflects the business you run now.",
    points: [
      "A new design for every page",
      "Clearer menus and page order",
      "Your existing content, tidied up",
    ],
    goodFor: "Businesses whose website is slow, dated or hard to use",
  },
  {
    slug: "changes-and-repairs",
    icon: Wrench,
    title: "Changes and repairs",
    summary: "New pages, fixes and updates to the website you already have.",
    detail:
      "Not every website needs replacing. If something is broken, missing or out of date, send us the link and we’ll quote the change on its own.",
    points: [
      "New pages and sections",
      "Broken layouts, links and forms",
      "Text, photo and price updates",
    ],
    goodFor: "Anyone with a website that is nearly right",
  },
  {
    slug: "google-ready",
    icon: SearchCheck,
    title: "Google-ready setup",
    summary:
      "Page titles, descriptions and structure that search engines can read.",
    detail:
      "We set each page up so Google can understand what it’s about. Nobody can honestly promise a first-place ranking, but a clear structure is where it starts.",
    points: [
      "A title and description for every page",
      "Clear headings and page addresses",
      "A sitemap for search engines",
    ],
    goodFor: "Every website we build",
  },
];

export const serviceGroups = [
  {
    title: "Get online",
    slugs: ["business-websites", "online-stores", "startup-launches"],
  },
  {
    title: "Make it do more",
    slugs: ["bookings", "menus-and-catalogs", "google-ready"],
  },
  {
    title: "Improve what you have",
    slugs: ["redesigns", "changes-and-repairs"],
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((item) => item.slug === slug)!;
