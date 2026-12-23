import type { ConceptSlug } from "./work";
import type { Faq } from "./faqs";

export type Service = {
  slug: string;
  /** Short name used in menus, cards and links. */
  title: string;
  summary: string;
  points: string[];
  goodFor: string;
  /** Title and description shown in search results. */
  seo: { title: string; description: string };
  headline: string;
  intro: string;
  sections: { title: string; text: string }[];
  price: string;
  concepts: ConceptSlug[];
  faqs: Faq[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "small-business-websites",
    title: "Business websites",
    summary:
      "Everything customers check before they call: what you do, where you are, how to reach you.",
    points: [
      "What you offer, in plain words",
      "Opening hours, location and directions",
      "Call, WhatsApp and contact buttons",
    ],
    goodFor: "Local shops, clinics, law firms, accountants and trades",
    seo: {
      title: "Small Business Websites from $100",
      description:
        "Get a small business website that explains what you do and brings in calls. 3 to 5 pages for $100, 10 to 12 pages for $249, designed for phones too.",
    },
    headline: "A small business website that answers before customers ask",
    intro:
      "Most people look a business up before they visit or call. We build the pages that answer their questions and give them an easy way to get in touch.",
    sections: [
      {
        title: "Start with what customers want to know",
        text: "What do you do? Do you cover my area? What does it cost? Are you open? A good business website answers these on the first screen or one tap away. We plan the pages around those questions, not around a template’s empty boxes.",
      },
      {
        title: "Give every main service its own page",
        text: "Someone searching for a divorce lawyer or a leather sofa repair wants a page about exactly that. On the Business package, each main service gets a page of its own, which helps visitors and gives search engines something specific to show.",
      },
      {
        title: "Make the next step obvious",
        text: "Your phone number, WhatsApp link and contact form stay easy to find on every page. On a phone, calling you should take one tap.",
      },
    ],
    price:
      "Most new business websites fit the Starter package at $100 for 3 to 5 pages, or the Business package at $249 for 10 to 12 pages.",
    concepts: ["law", "clinic", "barber"],
    faqs: [
      {
        question: "What pages does a small business website need?",
        answer:
          "Usually a home page, an about page, your services and a contact page. After that, add a page only when it answers a real question, such as prices, a gallery or frequently asked questions.",
      },
      {
        question: "I don’t have photos or text ready. Can we still start?",
        answer:
          "Yes. Tell us what you have. We’ll list what’s missing and suggest what to use until you have your own.",
      },
      {
        question: "Can I start small and add pages later?",
        answer:
          "Yes. A Starter website can grow. When you need more pages, we’ll quote them separately.",
      },
    ],
    related: ["booking-websites", "seo-friendly-websites", "website-redesign"],
  },
  {
    slug: "ecommerce-website-design",
    title: "Online stores",
    summary: "Products, categories and a clear path from browsing to checkout.",
    points: [
      "Product and category pages",
      "Cart and checkout",
      "Delivery and returns information",
    ],
    goodFor: "Clothing, cosmetics, jewelry, furniture and gift shops",
    seo: {
      title: "Ecommerce Website Design for Small Shops",
      description:
        "Ecommerce website design for small shops: product pages, categories, cart and checkout, planned for phone shoppers. Up to 25 pages for $499.",
    },
    headline: "Ecommerce website design for shops that want to sell online",
    intro:
      "Good photos, short descriptions and a cart that doesn’t get in the way. We organize your range so shoppers find the right product without hunting for it.",
    sections: [
      {
        title: "Categories people can browse",
        text: "Shoppers think in terms of gifts under $50 or shoes for a wedding, not stock codes. We sort your products into groups that make sense to the person buying, with filters only where the range is big enough to need them.",
      },
      {
        title: "Product pages that settle doubts",
        text: "Size, material, price, delivery and returns belong next to the photo. When those answers are missing, people leave to look for them and often don’t come back.",
      },
      {
        title: "A short checkout",
        text: "Extra steps lose sales. We keep the route from cart to payment as short as your payment provider allows, and we show delivery costs early so there’s no surprise at the end.",
      },
    ],
    price:
      "Smaller stores fit the Advanced package at $499 for up to 25 pages. A bigger range or special features get a custom quote. Your payment provider charges its own fees.",
    concepts: ["store", "florist", "furniture"],
    faqs: [
      {
        question: "Does each product count as a page?",
        answer:
          "Tell us how many products you have and we’ll confirm how the package applies before anything starts. Larger ranges get a custom quote.",
      },
      {
        question: "Which payment methods can I accept?",
        answer:
          "That depends on the payment provider you choose and the country you sell from. We’ll go through the options with you. The account is opened in your own name.",
      },
      {
        question: "I only sell a few products. Do I need a full store?",
        answer:
          "Maybe not. A few products can work well on a simple page with an order button or a WhatsApp link. We’ll suggest the cheaper route if it does the job.",
      },
    ],
    related: [
      "menu-and-catalog-websites",
      "seo-friendly-websites",
      "website-redesign",
    ],
  },
  {
    slug: "startup-website-design",
    title: "Startup launches",
    summary: "A sharp first site that explains the idea and collects sign-ups.",
    points: [
      "One clear message up front",
      "Your product shown, not just described",
      "Sign-up or demo request form",
    ],
    goodFor: "Founders, new products and first-time launches",
    seo: {
      title: "Startup Website Design from $100",
      description:
        "Web design for startups on a founder’s budget. One clear message, your product on the first screen and a sign-up form. Packages from $100.",
    },
    headline: "Startup website design that explains your idea fast",
    intro:
      "Early visitors decide in seconds whether they understand you. We put the idea and the product on the first screen, with one clear thing to do next.",
    sections: [
      {
        title: "One sentence, then the product",
        text: "If a stranger can’t repeat what you do after one read, the headline isn’t finished. We work on that sentence with you, then show the product right under it so nobody has to imagine it.",
      },
      {
        title: "Only the pages you need today",
        text: "A first launch rarely needs more than a home page, a product page, pricing and a contact or sign-up page. We leave room to add the rest once you know what people ask for.",
      },
      {
        title: "Ready for investors and first users",
        text: "The same site often has to convince a customer in the morning and an investor in the afternoon. We keep the main path simple for users and put the background on its own page.",
      },
    ],
    price:
      "Most first launches fit the Starter package at $100 for 3 to 5 pages. You can move up when the product does.",
    concepts: ["startup", "store", "furniture"],
    faqs: [
      {
        question: "My product isn’t finished. Is it too early for a website?",
        answer:
          "No. A simple page that explains the idea and collects email addresses is a good way to see who is interested before you launch.",
      },
      {
        question: "Can you build the app or product itself?",
        answer:
          "Our packages cover the website. If you need something more, describe it in the form and we’ll tell you honestly whether we can help.",
      },
      {
        question: "Can we change the message after launch?",
        answer:
          "Yes, and most startups do. Tell us what you’d like to change and we’ll quote it separately.",
      },
    ],
    related: [
      "small-business-websites",
      "seo-friendly-websites",
      "website-repairs-and-updates",
    ],
  },
  {
    slug: "booking-websites",
    title: "Bookings and requests",
    summary: "Tables, appointments and quote requests sent straight to you.",
    points: [
      "Table and appointment requests",
      "Quote forms with the details you need",
      "A WhatsApp option for quick questions",
    ],
    goodFor: "Restaurants, salons, barbers, clinics and gyms",
    seo: {
      title: "Booking Website Design for Local Businesses",
      description:
        "Booking website design for restaurants, salons, barbers, clinics and gyms. Take table, appointment and quote requests online. From $249.",
    },
    headline: "A booking website, so customers don’t have to call",
    intro:
      "Let people ask for a table, an appointment or a price while they’re already on your site, instead of hoping they remember to call you later.",
    sections: [
      {
        title: "Requests at any hour",
        text: "People book haircuts at midnight and dentists on Sunday afternoon. A request form keeps working after you close, and you confirm when you’re back.",
      },
      {
        title: "Ask only for what you need",
        text: "Every extra field loses someone. A restaurant needs a date, a time and a number of guests. A repair business needs a photo and a ZIP code. We design the form around your work.",
      },
      {
        title: "Use the system you already have",
        text: "If you already take bookings through another service, we can usually link to it from your website, so there’s still one diary to look after. Tell us which one you use.",
      },
    ],
    price:
      "Booking and quote forms are part of the Business package at $249 for 10 to 12 pages. Outside booking services may charge their own subscription.",
    concepts: ["clinic", "barber", "restaurant"],
    faqs: [
      {
        question: "Will customers get an instant confirmation?",
        answer:
          "A request form sends you the details and you confirm the time yourself. If you want automatic confirmation from a live calendar, tell us, because that needs a booking service and a separate check on cost.",
      },
      {
        question: "Can I take bookings through WhatsApp?",
        answer:
          "Yes. A button can open a chat with a message already started, so the customer only fills in the day and time.",
      },
      {
        question: "Can customers pay a deposit?",
        answer:
          "It’s possible with a payment or booking service that supports it. We’ll look at your case and quote it.",
      },
    ],
    related: [
      "small-business-websites",
      "menu-and-catalog-websites",
      "website-repairs-and-updates",
    ],
  },
  {
    slug: "menu-and-catalog-websites",
    title: "Menus and catalogs",
    summary: "Dishes, products or price lists that read well on a phone.",
    points: [
      "Clear sections and prices",
      "Photos where they help",
      "Easy to share as a link",
    ],
    goodFor: "Restaurants, cafes, bakeries, food trucks and grocers",
    seo: {
      title: "Online Menu and Catalog Websites",
      description:
        "Put your restaurant menu, product catalog or price list online as a real page that’s easy to read on a phone. No more PDF menus. Packages from $100.",
    },
    headline: "Your menu or catalog, easy to read on a phone",
    intro:
      "No more pinching and zooming a PDF. Your menu or price list becomes a proper page that loads quickly and is easy to read with one hand.",
    sections: [
      {
        title: "A page instead of a PDF",
        text: "A PDF made for printing is hard to read on a small screen. A web page fits any phone, can be read aloud by a screen reader and is easier for search engines to understand.",
      },
      {
        title: "Organized the way people choose",
        text: "Starters, mains and drinks for a restaurant. Bread, cakes and special orders for a bakery. We group items so people can jump to the part they want.",
      },
      {
        title: "One link for everything",
        text: "Put the same link in your Instagram bio, on your Google listing and in a QR code on the table. When the page changes, every place that points to it is up to date.",
      },
    ],
    price:
      "A single menu page can fit the Starter package at $100. Several menus, a gallery or a larger catalog suit the Business package at $249.",
    concepts: ["restaurant", "florist", "store"],
    faqs: [
      {
        question: "Can I still offer a PDF to print?",
        answer: "Yes. We can add a link to your PDF next to the page.",
      },
      {
        question: "Who changes the prices when they go up?",
        answer:
          "Send us the new prices and we’ll quote the update. If your prices change often, tell us at the start so we can plan for it.",
      },
      {
        question: "Do I need photos of every item?",
        answer:
          "No. A few good photos beat many poor ones. Clear names, short descriptions and prices do most of the work.",
      },
    ],
    related: [
      "booking-websites",
      "ecommerce-website-design",
      "small-business-websites",
    ],
  },
  {
    slug: "seo-friendly-websites",
    title: "Google-ready setup",
    summary:
      "Page titles, descriptions and structure that search engines can read.",
    points: [
      "A title and description for every page",
      "Clear headings and page addresses",
      "A sitemap for search engines",
    ],
    goodFor: "Every website we build",
    seo: {
      title: "SEO-Friendly Website Design",
      description:
        "SEO-friendly website design with clear titles, headings, page addresses and a sitemap, included in every WebWorry package from $100.",
    },
    headline: "SEO-friendly website design, included as standard",
    intro:
      "We set each page up so Google can understand what it’s about. Nobody can honestly promise a first-place ranking, but a clear structure is where it starts.",
    sections: [
      {
        title: "What we set up",
        text: "Every page gets its own title and description, one main heading, a readable address and links to related pages. Photos get descriptions, and a sitemap tells search engines which pages exist.",
      },
      {
        title: "What only you can add",
        text: "Google also looks at how useful your pages are and who mentions you. Real photos, honest reviews and a complete Google Business Profile make a big difference for a local business, and they have to come from you.",
      },
      {
        title: "What to expect",
        text: "A new website usually takes time to appear for competitive searches. Searches for your business name tend to come first, then specific services in your area. Be careful with anyone who guarantees a position.",
      },
    ],
    price:
      "This setup is part of every package, from $100. Ongoing SEO work, such as writing new articles each month, isn’t included and is quoted separately.",
    concepts: ["restaurant", "law", "furniture"],
    faqs: [
      {
        question: "Will my website be first on Google?",
        answer:
          "We can’t promise that, and neither can anyone else. We make sure nothing about the way the site is built holds it back.",
      },
      {
        question: "How long does it take to show up?",
        answer:
          "Google often finds a new site within days or weeks, but ranking well for competitive searches can take months. It depends on your area, your competition and your content.",
      },
      {
        question: "Can you improve the SEO of my existing website?",
        answer:
          "Yes. Send us the link. We’ll look at titles, headings, speed and structure, and quote the changes worth making.",
      },
    ],
    related: [
      "small-business-websites",
      "website-redesign",
      "website-repairs-and-updates",
    ],
  },
  {
    slug: "website-redesign",
    title: "Website redesigns",
    summary: "A new look and clearer structure for a site that has aged.",
    points: [
      "A new design for every page",
      "Clearer menus and page order",
      "Your existing content, tidied up",
    ],
    goodFor: "Businesses whose website is slow, dated or hard to use",
    seo: {
      title: "Website Redesign Services for Small Business",
      description:
        "Website redesign services for small businesses. We keep what works, fix what doesn’t and protect your page addresses. Send your link for a quote.",
    },
    headline: "Website redesign services for a site you’ve outgrown",
    intro:
      "We keep what works, rewrite what doesn’t, and rebuild the design so it looks right on today’s phones and reflects the business you run now.",
    sections: [
      {
        title: "Signs it’s time",
        text: "Text is tiny on a phone. The prices are two years old. You apologize before sharing the link. If two of these sound familiar, a redesign will probably do more than another small fix.",
      },
      {
        title: "Keep what already works",
        text: "Some of your pages may already bring in visitors from Google. We check the existing addresses first, keep them where we can and redirect the ones that change, so old links still lead somewhere useful.",
      },
      {
        title: "A clearer path for visitors",
        text: "Older sites tend to collect pages. We sort them, merge the overlaps and shorten the menu, so people reach your services and contact details faster.",
      },
    ],
    price:
      "We quote redesigns after seeing your website, because the size and condition vary so much. Our packages, from $100 to $499, are a good guide for a full rebuild.",
    concepts: ["furniture", "law", "clinic"],
    faqs: [
      {
        question: "Will I lose my Google rankings?",
        answer:
          "Any big change can move rankings for a while. We lower the risk by keeping page addresses where possible and redirecting the rest.",
      },
      {
        question: "Will my current website stay online while you work?",
        answer:
          "Yes. We build the new version separately and switch over once you’re happy with it.",
      },
      {
        question: "Can I keep my domain name?",
        answer:
          "Yes. The new website can use the same domain, so your address doesn’t change.",
      },
    ],
    related: [
      "website-repairs-and-updates",
      "seo-friendly-websites",
      "small-business-websites",
    ],
  },
  {
    slug: "website-repairs-and-updates",
    title: "Changes and repairs",
    summary: "New pages, fixes and updates to the website you already have.",
    points: [
      "New pages and sections",
      "Broken layouts, links and forms",
      "Text, photo and price updates",
    ],
    goodFor: "Anyone with a website that is nearly right",
    seo: {
      title: "Website Repair and Update Services",
      description:
        "Website repair and update services for small businesses. Broken forms, new pages, new prices or a layout that fails on phones. Quoted per job.",
    },
    headline: "Website repairs and updates, one job at a time",
    intro:
      "Not every website needs replacing. If something is broken, missing or out of date, send us the link and we’ll quote the change on its own.",
    sections: [
      {
        title: "Things we’re often the right fit for",
        text: "A contact form that stopped sending. A page that breaks on phones. A new service that needs its own page. Prices, photos or opening hours that are out of date.",
      },
      {
        title: "A price before any work",
        text: "Tell us what’s wrong and where you see it. We look first, then give you a price for that job. If a repair would cost more than it’s worth, we’ll say so.",
      },
      {
        title: "What we’ll need",
        text: "The link, a short description and a way to edit the site. Please don’t send passwords in the first message. We’ll agree a safe way to give access once you’ve accepted the quote.",
      },
    ],
    price:
      "Each change is quoted on its own, so you don’t need a monthly plan to get one thing fixed.",
    concepts: ["barber", "startup", "florist"],
    faqs: [
      {
        question: "Can you work on a website someone else built?",
        answer:
          "Usually, yes. It depends on how it was built and whether you have access to it. Send the link and we’ll check.",
      },
      {
        question: "Do you offer monthly maintenance?",
        answer:
          "Our standard offer is per job. If you expect regular changes, tell us what they are and we’ll quote for that.",
      },
      {
        question: "My website is completely down. What should I do?",
        answer:
          "First check that your domain and hosting are paid and active, since expired accounts are a common cause. If they are, message us on WhatsApp with the address and any error you see.",
      },
    ],
    related: [
      "website-redesign",
      "small-business-websites",
      "seo-friendly-websites",
    ],
  },
];

export const serviceGroups = [
  {
    title: "Get online",
    slugs: [
      "small-business-websites",
      "ecommerce-website-design",
      "startup-website-design",
    ],
  },
  {
    title: "Make it do more",
    slugs: [
      "booking-websites",
      "menu-and-catalog-websites",
      "seo-friendly-websites",
    ],
  },
  {
    title: "Improve what you have",
    slugs: ["website-redesign", "website-repairs-and-updates"],
  },
];

export const serviceBySlug = (slug: string) => {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
};
