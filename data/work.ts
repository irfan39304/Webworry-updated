import type { PackageName } from "./packages";

/** Concept designs. The businesses are fictional and must stay labelled as concepts. */
export type ConceptSlug =
  | "restaurant"
  | "florist"
  | "clinic"
  | "law"
  | "barber"
  | "store"
  | "startup"
  | "furniture";

export type Concept = {
  slug: ConceptSlug;
  label: string;
  business: string;
  tint: string;
  title: string;
  summary: string;
  points: string[];
  thinking: string;
  pages: string[];
  package: PackageName;
};

export const concepts: Concept[] = [
  {
    slug: "restaurant",
    label: "Restaurant",
    business: "Osteria Lume",
    tint: "#efe3d3",
    title: "Make them hungry, then make it easy",
    summary:
      "The food comes first. The booking button is never more than a thumb away.",
    points: [
      "Table booking on every screen",
      "Menu as a real page, not a PDF",
      "Hours and directions up front",
    ],
    thinking:
      "People choosing where to eat look at the food, then the menu, then how to get a table. The first screen handles all three, with one large photo and one red button.",
    pages: ["Home", "Menu", "Private dining", "Our kitchen", "Find us"],
    package: "Business",
  },
  {
    slug: "florist",
    label: "Florist",
    business: "Marlow Flowers",
    tint: "#f8dde1",
    title: "Orders for tonight, without the phone call",
    summary: "Bouquets, prices and delivery answered before anyone has to ask.",
    points: [
      "Bouquets with clear prices",
      "Same-day delivery message",
      "Weddings and subscriptions",
    ],
    thinking:
      "Flower orders are often last minute. The headline answers the only question that matters, and prices sit right under it so nobody has to call to ask.",
    pages: ["Bouquets", "Weddings", "Subscriptions", "Delivery", "Visit"],
    package: "Business",
  },
  {
    slug: "clinic",
    label: "Clinic",
    business: "Harbor Family Clinic",
    tint: "#dcecec",
    title: "Calm, clear and easy to book",
    summary:
      "Patients want to know three things: do you treat this, are you open, and when can I come in.",
    points: [
      "Online visit requests",
      "Services in plain words",
      "Opening hours always visible",
    ],
    thinking:
      "Nobody enjoys looking for a doctor. A friendly photo, today’s hours at the very top and one yellow button keep the page reassuring and quick to use.",
    pages: [
      "Services",
      "Our doctors",
      "Insurance",
      "Locations",
      "Book a visit",
    ],
    package: "Business",
  },
  {
    slug: "law",
    label: "Law firm",
    business: "Whitfield Law",
    tint: "#e3e2de",
    title: "Confidence before the first call",
    summary:
      "A serious look, a real face and practice areas a worried client can understand.",
    points: [
      "Consultation requests",
      "A page for each practice area",
      "Fees explained early",
    ],
    thinking:
      "Clients want to know who they’ll be dealing with and what it might cost. The attorney’s portrait leads, and fees get their own place in the menu.",
    pages: ["Practice areas", "Attorneys", "Fees", "Contact"],
    package: "Business",
  },
  {
    slug: "barber",
    label: "Barber",
    business: "Northside Barbers",
    tint: "#dfe3e2",
    title: "Prices, chair, done",
    summary:
      "People check the price, check the look and book. The page does it in one screen.",
    points: [
      "Price list on the first screen",
      "Book-a-chair button",
      "Barbers and location",
    ],
    thinking:
      "This one is short on purpose. A strong photo sets the tone, the price list is already on the first screen, and booking takes one tap.",
    pages: ["Services", "Barbers", "Shop", "Find us"],
    package: "Starter",
  },
  {
    slug: "store",
    label: "Online store",
    business: "Ember & Oat",
    tint: "#f1dccd",
    title: "Let the product do the selling",
    summary:
      "Big photography, short descriptions and a clear route to the cart.",
    points: [
      "Product and category pages",
      "Cart and checkout",
      "Gift and refill sections",
    ],
    thinking:
      "A candle can’t be smelled online, so the photography has to carry the feeling. Products and prices follow straight after the opening image.",
    pages: ["Shop all", "Scents", "Gifts", "Refills", "Product pages", "Cart"],
    package: "Advanced",
  },
  {
    slug: "startup",
    label: "Startup",
    business: "Rondo",
    tint: "#dbe7d6",
    title: "Explain the idea in five seconds",
    summary:
      "One sharp promise with the product right underneath it, ready for your first users.",
    points: [
      "Product shown on the first screen",
      "Sign-up call to action",
      "Pricing and feature pages",
    ],
    thinking:
      "New products are hard to picture. Showing the actual schedule under the headline explains more than another paragraph could.",
    pages: ["Product", "Pricing", "Customers", "Start free"],
    package: "Starter",
  },
  {
    slug: "furniture",
    label: "Workshop",
    business: "Kessler Woodworks",
    tint: "#e2dcd2",
    title: "Show the hands behind the work",
    summary:
      "Custom makers win on trust, so the site leads with the maker and asks for a quote.",
    points: [
      "Quote request form",
      "Gallery of finished pieces",
      "Materials and care",
    ],
    thinking:
      "Custom furniture is a big decision. Leading with the workshop shows who is making it, and a quote request suits it better than a cart.",
    pages: ["Tables", "Built-ins", "Repairs", "The workshop", "Get a quote"],
    package: "Business",
  },
];
