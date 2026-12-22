/**
 * Honest comparison pages (/compare/[slug]).
 * Prices are the platforms' published US prices with yearly billing, checked December 2026.
 * Re-check them every few months, update `checked`, and keep the tone fair: say when the other option is the better fit.
 */
export const pricesChecked = "December 2026";

export type Competitor = {
  slug: string;
  name: string;
  kind: string;
  pricingUrl: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  verdict: string;
  about: string[];
  plans: { name: string; price: string }[];
  /** cheapest plan suitable for a business with its own domain, yearly billing, $/month */
  businessMonthly: number;
  rows: { label: string; them: string; us: string }[];
  chooseThem: string[];
  chooseUs: string[];
  faqs: { q: string; a: string }[];
};

const us = {
  cost: "$100 one-time (Starter, up to 5 pages). Business $249, Growth $499. You pay for your domain and hosting separately.",
  who: "We design and build it for you",
  time: "Typically 5–7 days, with little of your time needed",
  design: "Designed for your business from a premium theme or from scratch",
  seo: "Titles, descriptions, headings, schema markup, sitemap and speed set up for you",
  speed: "Lightweight, fast-loading code built for mobile",
  own: "You own the site and content, agreed in writing; it isn't tied to a builder subscription",
  edits: "We make changes for you; updates after launch are agreed upfront",
  help: "A real person who knows your project",
};

export const competitors: Competitor[] = [
  {
    slug: "wix",
    name: "Wix",
    kind: "drag-and-drop website builder",
    pricingUrl: "https://www.wix.com/plans",
    metaTitle: "WebWorry vs Wix: Which Is Better for a Small Business Website?",
    metaDescription:
      "WebWorry vs Wix compared honestly: real costs over 3 years, design, SEO, speed and ownership. See when Wix is the better choice and when a $100 professional site wins.",
    intro:
      "Wix is one of the most popular ways to build a website yourself. WebWorry builds it for you, for a fixed price. Here's an honest look at which makes more sense for your business.",
    verdict:
      "Choose Wix if you enjoy designing, want to make frequent changes yourself and don't mind an ongoing subscription. Choose WebWorry if you'd rather have a professionally designed, fast, SEO-ready site done for you for a one-time $100, without learning a builder.",
    about: [
      "Wix lets you build a site by dragging elements onto a page, with hundreds of templates and an app market for bookings, stores and more. It's flexible and has a free plan, though the free plan shows Wix branding and uses a Wix web address, so most businesses need a paid plan.",
      "The trade-off is time and cost over time. You design, write and maintain the site yourself, and you pay a monthly plan for as long as the site is online. Wix sites can also be heavier than hand-built ones, so speed takes extra care.",
    ],
    plans: [
      { name: "Light", price: "$17/mo" },
      { name: "Core", price: "$29/mo" },
      { name: "Business", price: "$39/mo" },
      { name: "Business Elite", price: "$159/mo" },
    ],
    businessMonthly: 29,
    rows: [
      { label: "Upfront and ongoing cost", them: "Free plan with Wix branding; paid plans about $17–$159/month billed yearly", us: us.cost },
      { label: "Who builds it", them: "You, using the drag-and-drop editor", us: us.who },
      { label: "Your time", them: "Often several days to weeks to design, write and polish", us: us.time },
      { label: "Design", them: "Templates you customize yourself", us: us.design },
      { label: "SEO setup", them: "Built-in SEO tools you configure yourself", us: us.seo },
      { label: "Speed", them: "Good with care; apps and effects can slow pages", us: us.speed },
      { label: "Ownership", them: "Your content, but the site runs on Wix and can't be moved to other hosting", us: us.own },
      { label: "Making changes", them: "Edit anytime yourself in the editor", us: us.edits },
      { label: "Help", them: "Help center and customer care", us: us.help },
    ],
    chooseThem: [
      "You enjoy designing and want to edit the site yourself often",
      "You need Wix's built-in apps (for example, bookings or a store) and are happy to set them up",
      "You want to start on a free plan while you test an idea",
    ],
    chooseUs: [
      "You want a professional-looking site without learning a builder",
      "You'd rather pay once than keep a monthly website plan",
      "Speed and SEO matter and you want them set up properly from day one",
      "You want to own your site and not be tied to one platform",
    ],
    faqs: [
      {
        q: "Is Wix cheaper than WebWorry?",
        a: "Wix has a free plan, but most businesses need a paid plan for their own domain and no Wix ads. At about $17–$39 a month billed yearly, that's roughly $600–$1,400 over three years, plus your own time. WebWorry's Starter website is $100 one-time, and you pay for your domain and hosting separately.",
      },
      {
        q: "Can I move my Wix site to WebWorry?",
        a: "Wix sites can't be exported to other hosting, so we rebuild it. We can bring across your text, images and page structure, and set up redirects so you keep your Google rankings.",
      },
      {
        q: "Is Wix good for SEO?",
        a: "Wix has solid built-in SEO tools, and a well-configured Wix site can rank. The difference is who does the work: with Wix you set up titles, descriptions, structure and speed yourself; with WebWorry it's done for you as part of the build.",
      },
    ],
  },
  {
    slug: "squarespace",
    name: "Squarespace",
    kind: "design-focused website builder",
    pricingUrl: "https://www.squarespace.com/pricing",
    metaTitle: "WebWorry vs Squarespace: Cost, Design & SEO Compared",
    metaDescription:
      "WebWorry vs Squarespace for small businesses: honest comparison of 3-year costs, design, SEO, speed and ownership, plus when Squarespace is the better pick.",
    intro:
      "Squarespace is known for beautiful templates. WebWorry gives you a professionally designed site, built for you, for a one-time price. Here's how they compare in practice.",
    verdict:
      "Choose Squarespace if you want polished templates, like doing it yourself and are happy with a monthly plan. Choose WebWorry if you want a premium-looking site designed and set up for you, with SEO and speed handled, for a one-time $100.",
    about: [
      "Squarespace offers elegant, design-led templates and an all-in-one platform with hosting, a store, scheduling and email marketing add-ons. There's no free plan, but there is a free trial.",
      "As with any builder, you do the work: choosing a template, writing copy, sizing images and configuring SEO. And you pay a subscription for as long as the site is live. Templates also limit how far you can change a layout without code.",
    ],
    plans: [
      { name: "Basic", price: "$19/mo" },
      { name: "Core", price: "$29/mo" },
      { name: "Plus", price: "$49/mo" },
      { name: "Advanced", price: "$99/mo" },
    ],
    businessMonthly: 19,
    rows: [
      { label: "Upfront and ongoing cost", them: "No free plan; about $19–$99/month billed yearly", us: us.cost },
      { label: "Who builds it", them: "You, by customizing a template", us: us.who },
      { label: "Your time", them: "Often several days to get copy, images and settings right", us: us.time },
      { label: "Design", them: "Polished templates, with limits on layout changes", us: us.design },
      { label: "SEO setup", them: "Built-in SEO settings you configure yourself", us: us.seo },
      { label: "Speed", them: "Generally good; large images and add-ons can slow pages", us: us.speed },
      { label: "Ownership", them: "Your content, but the site runs on Squarespace; export is limited", us: us.own },
      { label: "Making changes", them: "Edit anytime yourself", us: us.edits },
      { label: "Help", them: "Help guides and customer support", us: us.help },
    ],
    chooseThem: [
      "You love Squarespace's templates and want to make changes yourself",
      "You plan to use its built-in store, scheduling or email tools",
      "You prefer an all-in-one subscription over working with a studio",
    ],
    chooseUs: [
      "You want a premium look without spending your own time designing",
      "You'd rather pay $100 once than about $230+ every year",
      "You want SEO, speed and mobile set up properly for you",
      "You want a site you own, not one tied to a subscription",
    ],
    faqs: [
      {
        q: "How much does Squarespace really cost over time?",
        a: "Plans run about $19–$99 a month billed yearly (more if billed monthly). Even the Basic plan is roughly $680 over three years, before paid add-ons. WebWorry's Starter website is $100 one-time, and you pay for your domain and hosting separately.",
      },
      {
        q: "Is Squarespace better for design?",
        a: "Squarespace templates look great, and they're a good choice if you enjoy customizing them. WebWorry's premium themes are designed per industry and adapted to your brand for you, and we can design something fully custom if you prefer.",
      },
      {
        q: "Can you move my Squarespace site?",
        a: "Yes. We rebuild it with your existing content and set up redirects from your old page addresses so you don't lose search traffic.",
      },
    ],
  },
  {
    slug: "wordpress",
    name: "WordPress.com",
    kind: "hosted WordPress platform",
    pricingUrl: "https://wordpress.com/pricing/",
    metaTitle: "WebWorry vs WordPress.com: Which Is Right for Your Business?",
    metaDescription:
      "WebWorry vs WordPress.com compared for small businesses: costs, setup time, plugins, speed, security and SEO. An honest look at when each one makes sense.",
    intro:
      "WordPress powers a huge share of the web, and WordPress.com is the easiest way to use it without managing your own server. Here's how it compares with having WebWorry build your site.",
    verdict:
      "Choose WordPress.com if you'll publish a lot yourself (a blog or news), want a huge plugin library and are comfortable with some technical setup. Choose WebWorry if you want a fast, secure, professionally designed business site done for you, with no plugins or updates to manage.",
    about: [
      "WordPress.com is the hosted version of WordPress. Entry plans are inexpensive, and higher plans unlock plugins and custom themes. It's excellent for blogging and content-heavy sites.",
      "The flip side is complexity. Designing a business site that looks professional usually means choosing themes and plugins, configuring them and keeping them updated. Too many plugins can also slow a site down.",
    ],
    plans: [
      { name: "Personal", price: "$4/mo" },
      { name: "Premium", price: "$8/mo" },
      { name: "Business", price: "$25/mo" },
      { name: "Commerce", price: "$45/mo" },
    ],
    businessMonthly: 8,
    rows: [
      { label: "Upfront and ongoing cost", them: "Free plan with ads; paid plans about $4–$45/month billed yearly (first-year prices; renewals can be higher)", us: us.cost },
      { label: "Who builds it", them: "You, using the block editor, themes and plugins", us: us.who },
      { label: "Your time", them: "Days to weeks, plus ongoing updates", us: us.time },
      { label: "Design", them: "Thousands of themes; a polished look takes skill", us: us.design },
      { label: "SEO setup", them: "Good, often with SEO plugins you configure", us: us.seo },
      { label: "Speed", them: "Varies with theme and plugins", us: us.speed },
      { label: "Ownership", them: "Strong: WordPress sites can be exported and moved", us: us.own },
      { label: "Making changes", them: "Edit anytime yourself; very flexible", us: us.edits },
      { label: "Help", them: "Support on paid plans plus a large community", us: us.help },
    ],
    chooseThem: [
      "You'll publish blog posts or news regularly and want full control",
      "You want access to thousands of plugins and themes",
      "You're comfortable learning WordPress and keeping it updated",
    ],
    chooseUs: [
      "You want a business site that looks professional without the learning curve",
      "You'd rather not manage themes, plugins and updates",
      "You want speed and security built in rather than added with plugins",
      "You want it done in about a week for a fixed price",
    ],
    faqs: [
      {
        q: "Is WordPress.com cheaper than WebWorry?",
        a: "On price alone, it often is. The entry plans are cheap, especially in the first year, but you design and look after the site yourself, and plugins need a higher plan. WebWorry's Starter website is $100 one-time, built for you, and you pay for your domain and hosting separately.",
      },
      {
        q: "Do you build on WordPress?",
        a: "We build with a modern, lightweight stack that's fast and secure by default and doesn't need plugin updates. If you specifically need WordPress (for example, to blog yourself), tell us and we'll talk through the best option for you.",
      },
      {
        q: "Which is better for SEO?",
        a: "Both can rank well. WordPress usually relies on SEO plugins you configure. WebWorry sets up titles, descriptions, headings, schema markup, a sitemap and fast loading as part of every build.",
      },
    ],
  },
];

export const getCompetitor = (slug: string) => competitors.find((c) => c.slug === slug);
