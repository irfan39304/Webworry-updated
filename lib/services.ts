import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  name: string;
  icon: IconName;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  body: string[];
  builds: string[];
  why: { t: string; d: string }[];
  tech: string[];
  forWho: string[];
  faqs: { q: string; a: string }[];
  priceNote: string;
  keywords: string[];
  relatedServices: string[];
  relatedIndustries: string[];
  relatedPosts: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    icon: "code",
    short: "Fast, secure, search-friendly websites and web apps built on a modern stack.",
    metaTitle: "Web Development Company for Small Business & Startups",
    metaDescription:
      "WebWorry is a web development company building fast, secure, SEO-friendly websites and web apps for US small businesses and startups. Websites from $100, custom builds quoted clearly.",
    h1: "Web development for small businesses and startups",
    intro:
      "WebWorry is a web development company that builds fast, secure and search-friendly websites and web applications, from a $100 starter site to fully custom builds quoted clearly upfront.",
    body: [
      "Great web development is more than code that works. It means pages that load quickly on a phone, structure that search engines can understand, and a build that's easy to grow. We use a modern stack (Next.js, React and TypeScript) that server-renders pages for speed and SEO, so your site feels instant and is easy for Google to crawl.",
      "We're a remote-first team serving clients across the USA and worldwide. Pricing is in US dollars, communication happens over email, WhatsApp or video call, and every project starts with a written scope so you always know what you're getting.",
    ],
    builds: [
      "Business and brochure websites",
      "Landing pages and campaign sites",
      "Custom web applications and portals",
      "E-commerce stores",
      "CMS-powered websites you can edit yourself",
      "API and third-party integrations (forms, payments, booking, email)",
      "Speed, Core Web Vitals and technical SEO improvements",
    ],
    why: [
      { t: "Performance first", d: "Lightweight, server-rendered pages that load quickly on every device and connection." },
      { t: "SEO built in", d: "Semantic HTML, clean URLs, metadata and structured data are part of every build." },
      { t: "Clear scope, clear price", d: "A written quote before work starts. You know the price before we start." },
    ],
    tech: ["Next.js", "React", "TypeScript", "Node.js", "Headless CMS options", "Stripe & PayPal integrations", "Vercel hosting"],
    forWho: ["Small businesses needing a professional website", "Startups validating an idea", "Agencies and freelancers needing extra development capacity", "Businesses replacing a slow or outdated site"],
    faqs: [
      { q: "What does a web development company do?", a: "A web development company designs, builds and maintains websites and web applications. That includes front-end design, back-end logic, integrations, performance and technical SEO." },
      { q: "How much does web development cost?", a: "Our websites start at $100 for a Starter site of up to 5 pages, $249 for Business and $499 for Growth. Custom web applications are scoped individually after we understand your requirements." },
      { q: "Do you work with US clients?", a: "Yes. The USA is our main market. We're based in Pakistan, work remotely, price in USD and schedule calls around US business hours." },
    ],
    priceNote: "Websites from $100 · custom builds quoted individually",
    keywords: ["web development company", "custom web development", "small business web development", "affordable web development"],
    relatedServices: ["website-design", "software-development", "seo-services"],
    relatedIndustries: ["startups", "professional-services", "online-stores"],
    relatedPosts: ["web-development-vs-web-design", "how-to-choose-a-web-developer"],
  },
  {
    slug: "website-design",
    name: "Website Design",
    icon: "palette",
    short: "Professional, on-brand website design that builds trust and turns visitors into customers.",
    metaTitle: "Website Design Services for Small Business from $100",
    metaDescription:
      "Affordable, professional website design for small businesses. Choose from ready-made design directions, get a mobile-friendly, SEO-ready site, starting at $100.",
    h1: "Website design that makes small businesses look established",
    intro:
      "First impressions happen in seconds. We design clean, modern, mobile-friendly websites that build trust fast and guide visitors to call, book or buy. Prices start at $100.",
    body: [
      "Good website design is about clarity: what you do, who it's for and what to do next. We start from proven layouts for your type of business, then tailor colors, typography and content so the site feels like yours, not a copy of everyone else's.",
      "You can browse our ready-made design directions, pick the style you like, and we'll adapt it with your branding, photos and copy. That's how we keep professional design affordable without cutting corners on quality.",
    ],
    builds: [
      "Homepage and key service pages",
      "Mobile-first responsive layouts",
      "Brand colors, typography and visual style",
      "Clear calls to action and contact paths",
      "Image and gallery sections",
      "Accessible, readable design",
    ],
    why: [
      { t: "Pick a design direction", d: "Choose from ready-made styles for your industry, then we tailor it to your brand." },
      { t: "Built to convert", d: "Layouts focus on one goal: getting visitors to contact or buy from you." },
      { t: "Looks right everywhere", d: "Designed mobile-first and tested on phones, tablets and desktops." },
    ],
    tech: ["Responsive CSS", "Accessible components", "Optimized images", "Google Fonts", "Next.js"],
    forWho: ["Local businesses without a website", "Businesses with an outdated design", "Startups needing a credible first site", "Freelancers and creatives"],
    faqs: [
      { q: "How much does website design cost?", a: "Starter website design starts at $100 for up to 5 pages. Larger designs with more pages and features are priced in our Business ($249) and Growth ($499) packages." },
      { q: "Can I choose a design?", a: "Yes. Browse our design gallery, pick the direction you like, and we'll customize it with your logo, colors, content and photos." },
      { q: "Will my website work on mobile?", a: "Always. Every site is designed mobile-first and tested across screen sizes." },
    ],
    priceNote: "From $100",
    keywords: ["website design services", "small business website design", "affordable web design", "professional website design"],
    relatedServices: ["web-development", "website-redesign", "landing-page-design"],
    relatedIndustries: ["restaurants", "salons", "home-services"],
    relatedPosts: ["what-does-a-100-dollar-website-include", "do-small-businesses-need-a-website"],
  },
  {
    slug: "software-development",
    name: "Software Development",
    icon: "terminal",
    short: "Custom software, dashboards, automation and internal tools built around how your business works.",
    metaTitle: "Custom Software Development Services for Growing Businesses",
    metaDescription:
      "Custom software development for small and growing businesses: dashboards, internal tools, automation, customer portals and MVPs. Scoped clearly and quoted upfront.",
    h1: "Custom software development for growing businesses",
    intro:
      "When off-the-shelf tools don't fit, we build software that does. Dashboards, internal tools, automations and customer portals, designed around your process and quoted clearly upfront.",
    body: [
      "Custom software development starts with understanding the problem. We map your workflow, agree what success looks like, and build the smallest useful version first so you see value early and can adjust before investing more.",
      "Unlike our $100 website packages, software projects are scoped individually. After a short discovery conversation we send a written proposal with deliverables, timeline and price. You stay in control throughout, with regular updates and demos along the way.",
    ],
    builds: [
      "Internal tools and admin dashboards",
      "Customer portals and booking systems",
      "Workflow automation and integrations",
      "MVPs and proof-of-concept products",
      "Data import, reporting and analytics views",
      "API development and third-party integrations",
    ],
    why: [
      { t: "Start small, learn fast", d: "We ship a focused first version so you get value quickly and can steer the build." },
      { t: "Built to be maintained", d: "Clean, documented code that's easy to extend by us or your future developers." },
      { t: "Transparent process", d: "Written proposals, milestones and regular demos, so you always see progress." },
    ],
    tech: ["TypeScript", "Node.js", "React", "Next.js", "PostgreSQL & other databases", "REST & GraphQL APIs", "Cloud hosting"],
    forWho: ["Businesses outgrowing spreadsheets", "Teams wanting to automate repetitive work", "Founders building an MVP", "Companies needing a custom customer portal"],
    faqs: [
      { q: "How much does custom software development cost?", a: "It depends on scope. After a short discovery call we provide a fixed written proposal. Small tools can be quoted quickly; larger systems are broken into milestones." },
      { q: "Do you build mobile apps?", a: "We focus on web-based software that works on every device. If you need a native app, tell us what you have in mind and we'll advise on the best approach." },
      { q: "Who owns the code?", a: "Ownership and handover are agreed in writing in your project proposal before work begins." },
    ],
    priceNote: "Quoted individually after discovery",
    keywords: ["custom software development", "software development company", "web-based software", "MVP development"],
    relatedServices: ["web-app-development", "web-development", "seo-services"],
    relatedIndustries: ["startups", "professional-services", "clinics"],
    relatedPosts: ["how-to-choose-a-web-developer", "web-development-vs-web-design"],
  },
  {
    slug: "web-app-development",
    name: "Web App Development",
    icon: "cpu",
    short: "SaaS products, portals and interactive web apps, from MVP to production.",
    metaTitle: "Web Application Development Services (SaaS, Portals & MVPs)",
    metaDescription:
      "Web application development for startups and businesses: SaaS products, customer portals, dashboards and MVPs built with Next.js, React and Node.js.",
    h1: "Web application development, from MVP to production",
    intro:
      "Have an idea for a web app, SaaS product or customer portal? We help you turn it into a working, secure, scalable product, starting with a focused MVP.",
    body: [
      "A web app is more than a website: users log in, data is saved, and logic runs behind the scenes. We design the user experience, build the front end and back end, and connect payments, email and other services so the product works end to end.",
      "We recommend validating with a lean MVP before investing in every feature. That keeps cost low, gets feedback sooner and gives you a solid foundation to grow from.",
    ],
    builds: [
      "SaaS MVPs and early-stage products",
      "User accounts, login and permissions",
      "Dashboards and data visualization",
      "Subscription billing integrations",
      "Customer and client portals",
      "Admin panels",
    ],
    why: [
      { t: "MVP-first approach", d: "Launch the core idea quickly, then build what users actually ask for." },
      { t: "Secure by design", d: "Authentication, validation and sensible defaults from day one." },
      { t: "Room to scale", d: "A modern stack that grows with your user base." },
    ],
    tech: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "Authentication providers"],
    forWho: ["Founders with a product idea", "Startups building an MVP", "Businesses needing client portals", "Teams digitising manual processes"],
    faqs: [
      { q: "How long does an MVP take?", a: "It depends on scope, but a focused MVP is often a matter of weeks rather than months. We confirm a realistic timeline in your proposal." },
      { q: "Can you add features later?", a: "Yes. We build with future growth in mind so new features can be added without rebuilding." },
    ],
    priceNote: "Quoted individually",
    keywords: ["web application development", "SaaS development", "MVP development company", "custom web app"],
    relatedServices: ["software-development", "web-development", "ecommerce-development"],
    relatedIndustries: ["startups", "professional-services"],
    relatedPosts: ["how-to-choose-a-web-developer"],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    icon: "shopping",
    short: "Online stores that load fast, feel trustworthy and make checkout easy.",
    metaTitle: "E-commerce Website Development for Small Businesses",
    metaDescription:
      "E-commerce website development for small businesses: fast, mobile-first online stores with SEO-friendly product pages and smooth checkout. Request a clear quote.",
    h1: "E-commerce website development that turns browsers into buyers",
    intro:
      "A good online store feels effortless: clear products, trustworthy pages and a smooth path to checkout. We build e-commerce websites that look professional on every device and are structured to be found.",
    body: [
      "Shoppers decide fast. Clear photography, honest descriptions, visible delivery and return information, and a quick mobile checkout all raise confidence and sales. We design product and category pages with those basics in mind.",
      "We'll recommend the right approach for your products and budget, whether that's a hosted store platform or a custom build, and confirm every detail in your quote. E-commerce isn't part of the $100 Starter package, but we'll give you a clear price after we understand your catalog.",
    ],
    builds: [
      "Product and category pages",
      "Cart and checkout setup",
      "Payment gateway integration",
      "Shipping and tax configuration",
      "Product SEO structure and schema",
      "Trust pages: delivery, returns, contact",
    ],
    why: [
      { t: "Mobile-first checkout", d: "Most shoppers buy on their phones, so we build for them first." },
      { t: "Search-friendly products", d: "Clean URLs, headings and product markup help you get found." },
      { t: "Trust at every step", d: "Clear policies and secure payments reduce abandoned carts." },
    ],
    tech: ["Next.js", "Stripe", "PayPal", "Shopify & WooCommerce options", "Image optimization"],
    forWho: ["Boutiques and product brands", "Makers and craft sellers", "Local shops going online", "Businesses leaving marketplaces"],
    faqs: [
      { q: "Is e-commerce included in the $100 package?", a: "No. The Starter package is for up to five information pages. Online stores are scoped individually based on products and features." },
      { q: "Which platforms do you use?", a: "We recommend what fits your products and budget, which may be a hosted platform or a custom build, and confirm details in your quote." },
    ],
    priceNote: "Quoted individually",
    keywords: ["ecommerce website development", "online store development", "small business ecommerce website", "ecommerce web design"],
    relatedServices: ["web-development", "website-design", "seo-services"],
    relatedIndustries: ["online-stores"],
    relatedPosts: ["online-store-website-cost", "how-much-does-a-website-cost"],
  },
  {
    slug: "website-redesign",
    name: "Website Redesign",
    icon: "refresh",
    short: "Refresh a slow, dated website into a modern, mobile-friendly site that converts.",
    metaTitle: "Website Redesign Services for Small Business",
    metaDescription:
      "Website redesign services to modernize an outdated site: mobile-friendly design, faster pages, better SEO structure and clearer calls to action. Request a quote today.",
    h1: "Website redesign for a faster, modern, higher-converting site",
    intro:
      "If your website looks dated, loads slowly or isn't bringing in inquiries, a redesign can transform results. We modernize the design, speed and structure while protecting the SEO you've already built.",
    body: [
      "A redesign is a chance to fix what isn't working: confusing navigation, weak calls to action, poor mobile experience and slow loading. We review your current site, keep what's valuable, and rebuild the rest.",
      "SEO matters during redesigns. We map your existing URLs and set up redirects so you don't lose rankings, and we improve titles, headings and structure along the way.",
    ],
    builds: [
      "Full visual redesign",
      "Mobile-friendly rebuild",
      "Content and navigation restructure",
      "Speed and Core Web Vitals improvements",
      "URL mapping and 301 redirects",
      "Improved on-page SEO",
    ],
    why: [
      { t: "Protect your rankings", d: "Careful URL mapping and redirects keep existing traffic safe." },
      { t: "Faster and lighter", d: "Modern code that loads quickly and feels smooth." },
      { t: "Clearer journeys", d: "Restructured pages that guide visitors to take action." },
    ],
    tech: ["Next.js", "Redirect mapping", "Image optimization", "Google Search Console"],
    forWho: ["Businesses with a dated website", "Sites that aren't mobile-friendly", "Websites with slow load times", "Brands that have rebranded"],
    faqs: [
      { q: "Will I lose my Google rankings in a redesign?", a: "We plan the migration carefully with URL mapping and 301 redirects to minimize ranking risk." },
      { q: "How much does a redesign cost?", a: "Redesigns follow our package pricing based on the number of pages (from $100 for up to 5 pages), with scope confirmed in writing." },
    ],
    priceNote: "From $100",
    keywords: ["website redesign services", "website redesign cost", "modernize old website", "small business website redesign"],
    relatedServices: ["website-design", "seo-services", "web-development"],
    relatedIndustries: ["restaurants", "home-services", "clinics"],
    relatedPosts: ["website-launch-checklist"],
  },
  {
    slug: "seo-services",
    name: "SEO-Friendly Development",
    icon: "search",
    short: "Technical and on-page SEO foundations built into every website we make.",
    metaTitle: "SEO-Friendly Website Development & On-Page SEO",
    metaDescription:
      "SEO-friendly website development and on-page SEO: clean structure, fast pages, metadata, schema markup and sitemaps so search engines can find and understand your business.",
    h1: "SEO-friendly website development and on-page SEO",
    intro:
      "A beautiful website nobody can find doesn't help. We build technical and on-page SEO foundations into every site so search engines can crawl, understand and rank your pages.",
    body: [
      "SEO starts with the build. Fast loading, mobile-friendly layouts, a logical heading structure, descriptive page titles and meta descriptions, clean URLs, XML sitemaps and structured data all make it easier for Google to understand your business.",
      "We're honest about SEO: nobody can guarantee a number-one ranking. What we can do is remove technical obstacles, structure your content around the searches your customers make, and give you a strong base to build on with content and local listings.",
    ],
    builds: [
      "Page titles, meta descriptions and headings",
      "XML sitemap and robots configuration",
      "Schema.org structured data",
      "Core Web Vitals and speed optimization",
      "Internal linking structure",
      "Google Search Console and Business Profile guidance",
    ],
    why: [
      { t: "Technical foundations", d: "Crawlable, fast, mobile-friendly pages with clean code." },
      { t: "Content structure", d: "Pages organized around the keywords your customers use." },
      { t: "No empty promises", d: "Straight advice, with no guaranteed-rankings gimmicks." },
    ],
    tech: ["Schema.org JSON-LD", "XML sitemaps", "Canonical URLs", "Open Graph", "Google Search Console"],
    forWho: ["New websites needing a strong start", "Local businesses wanting to show in map results", "Sites with technical SEO issues", "Businesses planning content marketing"],
    faqs: [
      { q: "Can you guarantee first-page rankings?", a: "No one honestly can. Rankings depend on competition, content, links and many other factors. We build strong foundations and advise on the next steps." },
      { q: "Is SEO included in the $100 website?", a: "Yes, basic on-page SEO is included: titles, meta descriptions, headings and a mobile-friendly, fast-loading build. Business and Growth packages add deeper SEO foundations." },
    ],
    priceNote: "Included in every package",
    keywords: ["seo friendly web development", "on-page seo services", "technical seo for small business", "seo website design"],
    relatedServices: ["web-development", "website-redesign", "website-design"],
    relatedIndustries: ["home-services", "restaurants", "real-estate"],
    relatedPosts: ["local-seo-checklist-small-business-website", "website-launch-checklist"],
  },
  {
    slug: "landing-page-design",
    name: "Landing Page Design",
    icon: "layout",
    short: "Focused, fast landing pages that turn ad and search traffic into leads.",
    metaTitle: "Landing Page Design Services from $100",
    metaDescription:
      "Conversion-focused landing page design from $100: clear messaging, fast loading and lead-capture forms for ads, launches and campaigns.",
    h1: "Landing page design that turns clicks into customers",
    intro:
      "A landing page has one job: to get a visitor to take one action. We design fast, focused pages with clear messaging and a simple lead form, ready for campaigns, launches and ads.",
    body: [
      "The best landing pages remove distractions. We lead with a clear promise, back it up with proof and benefits, and make the call to action impossible to miss on any device.",
      "Because speed affects both conversions and ad costs, we build lightweight pages that load quickly, and we set them up so you can track results with your preferred analytics tool.",
    ],
    builds: [
      "Single-page campaign sites",
      "Lead-capture and waitlist forms",
      "Clear value proposition and benefits",
      "Social proof sections (using your real reviews)",
      "Fast, mobile-first layouts",
      "Analytics-ready setup",
    ],
    why: [
      { t: "One clear goal", d: "Every element supports a single call to action." },
      { t: "Fast loading", d: "Speed helps conversions and ad quality." },
      { t: "Easy to expand", d: "Grow a landing page into a full site when you're ready." },
    ],
    tech: ["Next.js", "Form handling", "Analytics integrations", "Optimized imagery"],
    forWho: ["Startups launching a product", "Businesses running ads", "Events and promotions", "Anyone validating an idea"],
    faqs: [
      { q: "How much does a landing page cost?", a: "A single landing page fits within our $100 Starter package. Pages with extra sections or integrations are quoted clearly upfront." },
      { q: "Can you connect my email tool?", a: "Common email and form tools can usually be connected. We confirm specific integrations in your quote." },
    ],
    priceNote: "From $100",
    keywords: ["landing page design", "cheap landing page design", "landing page for small business", "lead generation landing page"],
    relatedServices: ["website-design", "web-development", "seo-services"],
    relatedIndustries: ["startups", "gyms-fitness", "professional-services"],
    relatedPosts: ["what-does-a-100-dollar-website-include"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
