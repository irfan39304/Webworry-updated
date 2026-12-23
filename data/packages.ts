/** Packages, prices and what each one includes. */
export type PackageName = "Starter" | "Business" | "Advanced";

export type Package = {
  name: PackageName;
  price: string;
  pages: string;
  shortPages: string;
  summary: string;
  includes: string[];
};

export const packages: Package[] = [
  {
    name: "Starter",
    price: "$100",
    pages: "3 to 5 pages",
    shortPages: "3 to 5 pages",
    summary: "For a business that needs a proper home online.",
    includes: [
      "Home, about, services and contact",
      "Designed for phones and computers",
      "WhatsApp and contact buttons",
    ],
  },
  {
    name: "Business",
    price: "$249",
    pages: "10 to 12 pages",
    shortPages: "10 to 12",
    summary: "For showing everything you offer in detail.",
    includes: [
      "A page for each main service",
      "Room for a menu, gallery or team",
      "Contact, booking or quote form",
    ],
  },
  {
    name: "Advanced",
    price: "$499",
    pages: "Up to 25 pages",
    shortPages: "Up to 25",
    summary: "For stores, larger ranges and growing companies.",
    includes: [
      "Categories, products or locations",
      "Space for guides and articles",
      "Structure planned to grow",
    ],
  },
];

export const priceOf = (name: PackageName) =>
  packages.find((item) => item.name === name)!.price;

/** Rows of the comparison table, in the order Starter, Business, Advanced. */
export const comparison: { label: string; values: (string | boolean)[] }[] = [
  { label: "Pages", values: ["3 to 5", "10 to 12", "Up to 25"] },
  { label: "Designed for phones and computers", values: [true, true, true] },
  { label: "WhatsApp and contact buttons", values: [true, true, true] },
  {
    label: "Page titles and descriptions for Google",
    values: [true, true, true],
  },
  { label: "A page for each main service", values: [false, true, true] },
  { label: "Menu, gallery or team pages", values: [false, true, true] },
  { label: "Booking or quote form", values: [false, true, true] },
  { label: "Product categories or locations", values: [false, false, true] },
  { label: "Guides and articles", values: [false, false, true] },
];
