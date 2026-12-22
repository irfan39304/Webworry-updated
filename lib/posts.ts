import { withExtras } from "./postsMore";
import { costPosts } from "./postsCost";
import { guidePosts } from "./postsGuides";

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string; // ISO
  readMinutes: number;
  tag: string;
  keywords: string[];
  sections: { h: string; p: string[]; list?: string[] }[];
  relatedServices: string[];
  relatedPosts: string[];
  /** Where the facts come from. Shown under the article. */
  sources?: { name: string; url: string }[];
};

/**
 * Blog posts. Keep claims checkable: prices for other providers are typical published ranges
 * (see marketSources in lib/content.ts) and should be re-checked once a year.
 */
const basePosts: Post[] = [
  {
    slug: "how-much-does-a-website-cost",
    title: "How Much Does a Website Cost for a Small Business in 2026?",
    metaTitle: "How Much Does a Website Cost for a Small Business? (2026 Guide)",
    description:
      "What small businesses really pay for a website in 2026: DIY builders, freelancers, agencies and custom builds, plus the running costs people forget.",
    date: "2026-12-20",
    readMinutes: 9,
    tag: "Pricing guide",
    keywords: ["how much does a website cost", "website cost for small business", "cost of building a website", "small business website price"],
    sections: [
      {
        h: "The short answer",
        p: [
          "A small business website can cost anything from almost nothing (if you build it yourself) to $10,000 or more (if a full-service agency builds it). That range is so wide because \"a website\" can mean a simple three-page site that explains what you do, or a custom platform with online payments, bookings and customer accounts.",
          "For most small businesses in the US, the honest answer looks like this: a DIY builder costs roughly $4 to $40 a month plus your own time, a freelancer typically charges about $300 to $3,000, and agencies usually start around $2,500 and go well past $10,000. These are typical published ranges, and every provider prices differently.",
          "At WebWorry, a professional Starter website is $100 for up to five pages, with Business ($249) and Growth ($499) packages for bigger sites. The rest of this guide explains what drives those numbers, so you can compare any quote fairly, including ours.",
        ],
      },
      {
        h: "Option 1: DIY website builders",
        p: [
          "Builders such as Wix, Squarespace and similar tools let you drag and drop a site together from templates. The monthly plan is usually low, and you can start today.",
          "The real cost is your time. Choosing a template, writing every page, sizing photos, setting up SEO and fixing the mobile layout can easily take several evenings or weekends, and many owners end up with a site that looks unfinished. Your site also stays tied to that platform: if you stop paying, it goes offline, and moving it elsewhere usually means rebuilding.",
        ],
        list: [
          "Best for: people who enjoy design, have time and want full control",
          "Typical cost: about $4 to $40 a month for the plan, more for e-commerce plans and paid apps",
          "Watch out for: monthly fees that never end, and platform lock-in",
        ],
      },
      {
        h: "Option 2: Freelancers",
        p: [
          "A freelance designer or developer builds the site for you. Quality and price vary hugely from person to person, which is both the opportunity and the risk.",
          "A strong freelancer can deliver great work at a fair price. The things to check are their portfolio, how they communicate, what happens if they become unavailable, and whether the quote clearly says who owns the finished site.",
        ],
        list: [
          "Best for: businesses that have found someone they trust through referrals or a strong portfolio",
          "Typical cost: about $300 to $3,000 for a small business site",
          "Watch out for: vague scope, no written quote, and unclear ownership",
        ],
      },
      {
        h: "Option 3: Agencies",
        p: [
          "Agencies bring a team: strategists, designers, developers and an account manager. That structure is valuable for large or complex projects, and it is also why agency prices are higher. You are paying for meetings, management and overhead as well as the build.",
        ],
        list: [
          "Best for: established companies with complex needs and bigger budgets",
          "Typical cost: about $2,500 to $10,000+, often with a monthly retainer",
          "Watch out for: quotes that grow as the project goes on",
        ],
      },
      {
        h: "Option 4: Small studios with fixed packages",
        p: [
          "Small studios like WebWorry sit between freelancers and agencies. A small team designs and builds the site, but the scope is packaged so the price can be fixed and low. You talk directly to the people building your site, without account managers in between.",
          "The trade-off is focus. A $100 Starter site is deliberately simple: up to five pages, a contact form and strong basics. It is not a 40-page custom platform, and a good studio will tell you that upfront.",
        ],
      },
      {
        h: "What actually drives the price",
        p: ["Whoever you hire, these are the factors that move a quote up or down:"],
        list: [
          "Number of pages: a 3-page site and a 30-page site are very different jobs",
          "Custom design vs a theme: designing every layout from scratch takes longer than tailoring a proven theme",
          "Features: online stores, bookings, memberships and customer logins all add build and testing time",
          "Content: if the provider writes your copy or sources photos, that is extra work",
          "Integrations: payment gateways, email marketing tools, CRMs and calendars",
          "Revisions: how many rounds of changes are included before extra work is charged",
          "Speed and SEO: some providers include technical SEO and performance work; others bill it separately",
        ],
      },
      {
        h: "The ongoing costs most people forget",
        p: [
          "The build is a one-time cost, but every website has a few running costs. Ask every provider to list these in writing so you can compare like for like.",
        ],
        list: [
          "Domain name: usually renewed every year",
          "Hosting: monthly or yearly, depending on the provider and traffic",
          "Business email: if you want addresses like you@yourbusiness.com",
          "Paid plugins or apps: booking tools, store apps or premium forms",
          "Maintenance: updates, backups and small content changes over time",
        ],
      },
      {
        h: "How to compare quotes fairly",
        p: [
          "Two quotes can look different simply because they include different things. Before you decide, line them up against the same checklist: number of pages, design approach, features, who writes the content, revisions, SEO basics, timeline, ongoing costs and, most importantly, who owns the site when it is finished.",
          "A cheaper quote with clear scope and ownership is often better value than an expensive one with vague promises. A higher quote can be completely justified if it includes work the cheaper one leaves out.",
        ],
      },
      {
        h: "Red flags in a website quote",
        list: [
          "No written scope, or a scope that just says \"website\"",
          "Guaranteed number-one Google rankings (nobody can honestly promise this)",
          "Unclear ownership of your domain, content or design",
          "Large upfront payment with no milestones",
          "Monthly fees that are never explained",
        ],
        p: [],
      },
      {
        h: "How to get the best value",
        p: [
          "Start with what your business needs today: a clear, fast, mobile-friendly site that explains what you do and makes it easy to contact you. Most small businesses don't need dozens of pages on day one.",
          "Launch a focused site, see what customers ask about, then add pages, a shop or bookings when the business is ready. That is exactly why our Starter package exists: a professional base for $100 that you can grow later without starting over.",
        ],
      },
    ],
    relatedServices: ["website-design", "web-development", "ecommerce-development"],
    relatedPosts: ["what-does-a-100-dollar-website-include", "how-to-choose-a-web-developer"],
  },
  {
    slug: "what-does-a-100-dollar-website-include",
    title: "What Does a $100 Website Actually Include?",
    metaTitle: "What Does a $100 Website Include? A Clear Breakdown",
    description:
      "Wondering what you really get for a $100 website? Here's what's included, what costs extra, how it works and who it suits.",
    date: "2026-12-19",
    readMinutes: 8,
    tag: "$100 website",
    keywords: ["$100 website", "cheap website design", "affordable website for small business", "low cost website"],
    sections: [
      {
        h: "Is a $100 website too good to be true?",
        p: [
          "It's a fair question, and you should ask it of any low price. A $100 website is not a custom 40-page platform, and we will never pretend it is. It is a focused, professional starter site that gets a small business online quickly and credibly.",
          "The price is possible because the scope is tight and the process is efficient. We start from proven layouts, keep the page count small and skip the meetings, account managers and overhead that make agency projects expensive. You still get a real designer and developer building your site.",
        ],
      },
      {
        h: "Exactly what's included in the $100 Starter",
        p: ["Here is everything in the Starter package:"],
        list: [
          "Up to five pages, for example Home, About, Services, Gallery and Contact",
          "Your choice of one of our premium themes, or a simple custom design",
          "Your logo, colors, words and photos added for you",
          "Mobile-friendly, responsive layout tested on phones, tablets and desktops",
          "A contact form plus a WhatsApp or click-to-call button",
          "Basic on-page SEO: page titles, meta descriptions, headings and image alt text",
          "A fast-loading, SSL-ready build",
          "One round of revisions before launch",
          "A written scope and fixed price before you pay",
        ],
      },
      {
        h: "What costs extra (and why we tell you upfront)",
        p: [
          "Some things are not part of the $100 package. We list them so you know upfront:",
        ],
        list: [
          "Your domain name and hosting (you own these in your own name)",
          "Extra pages beyond five",
          "Online stores, booking systems, memberships and other custom features",
          "Writing all of your website copy from scratch",
          "Additional revision rounds beyond the one included",
        ],
      },
      {
        h: "How a $100 website compares with the alternatives",
        p: [
          "A DIY builder may cost less upfront, but you do all the work and pay a subscription every month. A freelancer or agency will usually charge hundreds or thousands of dollars for a similar small site. The $100 Starter sits in between: professional work at a price a new business can say yes to today.",
          "The honest trade-off is scope. If you need a large site, complex features or a fully bespoke brand on day one, the Business ($249), Growth ($499) or a custom quote will fit better.",
        ],
      },
      {
        h: "How the process works",
        list: [
          "Pick a theme from our gallery, or tell us you want something custom",
          "Send us a short message about your business, your logo and any photos",
          "Get a written scope and fixed price, and agree to it before paying",
          "We build the site, usually in about 5 to 7 days",
          "You review it, request your changes, and we launch",
        ],
        p: ["Most of the work happens on our side. A typical Starter project needs about an hour of your time in total."],
      },
      {
        h: "What you need to prepare",
        p: ["You don't need everything perfect. These make the build faster:"],
        list: [
          "Your logo (or just your business name if you don't have one yet)",
          "A short description of what you do and who you serve",
          "Your services or products, ideally with prices or \"from\" prices",
          "Contact details, service area and opening hours",
          "A few photos of your work, team or premises, if you have them",
        ],
      },
      {
        h: "Will a $100 website rank on Google?",
        p: [
          "It includes the technical foundations Google looks for: crawlable pages, clean headings, metadata, mobile-friendly design and fast loading. That gives you a solid base.",
          "Rankings also depend on competition, your content, reviews and your Google Business Profile. Nobody can honestly guarantee a position, and you should be wary of anyone who does. What we can promise is that your site won't hold you back.",
        ],
      },
      {
        h: "Who a $100 website is perfect for",
        list: [
          "New businesses that need to look credible from day one",
          "Local service providers: plumbers, salons, cleaners, tutors, trainers",
          "Freelancers and consultants who need a professional home online",
          "Businesses that only have a social media page today",
          "Startups testing an idea before investing in a bigger build",
        ],
        p: [],
      },
      {
        h: "Upgrading later",
        p: [
          "Your Starter site is built to grow. When you're ready, we can add pages, a blog, a shop or online bookings, or move you to the Business or Growth package. You don't have to start again, and you never pay for features you don't need yet.",
        ],
      },
    ],
    relatedServices: ["website-design", "landing-page-design"],
    relatedPosts: ["how-much-does-a-website-cost", "website-launch-checklist"],
  },
  {
    slug: "web-development-vs-web-design",
    title: "Web Development vs Web Design: What's the Difference?",
    metaTitle: "Web Development vs Web Design: What's the Difference?",
    description:
      "Web design and web development are related but different. Learn what each one covers, the skills involved, and which you need for your business website.",
    date: "2026-12-18",
    readMinutes: 7,
    tag: "Explainer",
    keywords: ["web development vs web design", "difference between web design and web development", "web designer vs web developer"],
    sections: [
      {
        h: "The one-sentence answer",
        p: [
          "Web design decides how a website looks and feels; web development makes it actually work. A designer plans the layout, colors, typography and the path a visitor takes. A developer turns that plan into fast, secure code that works on every device.",
          "Think of building a house: the architect draws the plans and chooses the finishes, and the builders make it stand up, wire it and plumb it. A good website needs both.",
        ],
      },
      {
        h: "What web design covers",
        p: [
          "Web design is about people. Its job is to make the site clear, attractive and easy to use, so visitors understand what you offer and take the next step.",
        ],
        list: [
          "Layout and visual hierarchy: what visitors see first, second and third",
          "Branding: colors, typography, imagery and tone that match your business",
          "User experience (UX): navigation, page flow and calls to action",
          "Responsive design: how layouts adapt from phone to desktop",
          "Accessibility: readable contrast, clear labels and sensible structure",
        ],
      },
      {
        h: "What web development covers",
        p: [
          "Web development is about making the design real and reliable. Developers usually split the work into two areas:",
        ],
        list: [
          "Front-end development: the HTML, CSS and JavaScript that build what visitors see and click",
          "Back-end development: servers, databases, user accounts, payments and business logic",
          "Performance: making pages load fast, especially on mobile networks",
          "Technical SEO: crawlable structure, sitemaps, metadata and schema",
          "Security: HTTPS, safe forms, spam protection and updates",
        ],
      },
      {
        h: "Skills and tools",
        p: [
          "Designers typically work in tools like Figma to create layouts and prototypes, and think in terms of user journeys, visual balance and brand. Developers write code with frameworks such as Next.js or React, work with hosting platforms and databases, and think in terms of speed, structure and edge cases.",
          "Many people have skills on both sides, but they are distinct crafts. A site that only one side has touched usually shows it.",
        ],
      },
      {
        h: "What goes wrong when you only have one",
        list: [
          "Design without development: beautiful mock-ups that load slowly, break on phones or can't be updated",
          "Development without design: technically solid sites that confuse visitors and don't convert",
          "Templates without either: sites that look like everyone else's and don't explain your business well",
        ],
        p: [],
      },
      {
        h: "Do you need both?",
        p: [
          "For almost every business website, yes. Your website has one job: turn visitors into inquiries or sales. Design makes visitors want to stay and act; development makes sure nothing gets in their way.",
          "That's why every WebWorry package includes both. The same small team designs and builds your site, so nothing gets lost in a hand-over.",
        ],
      },
      {
        h: "Which should you hire?",
        p: [
          "If you need a professional business website, hire one team that does both. Hiring a designer and a separate developer works for larger projects, but for a small business it usually adds cost and coordination.",
          "If you are building a web app, an internal tool or custom software, prioritize strong development skills, then make sure someone is responsible for usability too. Software that people find hard to use rarely gets used.",
        ],
      },
      {
        h: "Questions to ask any provider",
        list: [
          "Who designs the site, and who builds it?",
          "Will I see the design before it is built?",
          "How do you test on phones and different browsers?",
          "Are speed, SEO basics and accessibility included?",
          "Can I update the content myself after launch?",
        ],
        p: [],
      },
    ],
    relatedServices: ["web-development", "website-design", "software-development"],
    relatedPosts: ["how-to-choose-a-web-developer", "how-much-does-a-website-cost"],
  },
  {
    slug: "local-seo-checklist-small-business-website",
    title: "Local SEO Checklist for Small Business Websites",
    metaTitle: "Local SEO Checklist for Small Business Websites (US Guide)",
    description:
      "A practical local SEO checklist for small business websites: Google Business Profile, on-page basics, reviews, citations, content and tracking.",
    date: "2026-12-17",
    readMinutes: 9,
    tag: "SEO",
    keywords: ["local seo checklist", "local seo for small business", "small business seo", "google business profile tips"],
    sections: [
      {
        h: "Why local SEO matters",
        p: [
          "When someone searches \"plumber near me\" or \"hair salon in Austin\", Google shows a map with three local businesses (the local pack) above the normal results. Local SEO is the work that helps your business appear in those places.",
          "For a local business, these searches are some of the most valuable traffic there is: the person is nearby, has a need right now and is ready to call. You don't need to outrank national brands; you need to be the obvious choice in your area.",
          "Google says local rankings mainly depend on three things: relevance (how well you match the search), distance (how close you are) and prominence (how well known and well reviewed you are). Everything below supports one of those three.",
        ],
      },
      {
        h: "1. Claim and complete your Google Business Profile",
        p: ["Your Google Business Profile is the single most important local SEO asset. Make it complete and accurate:"],
        list: [
          "Choose the most specific primary category, then add relevant secondary ones",
          "Use your real business name, without extra keywords stuffed in",
          "Add accurate hours, including holiday hours",
          "List your services or products with short descriptions",
          "Upload real photos of your work, team and premises, and keep adding them",
          "Set your service area if you visit customers, and only list an address where you genuinely operate",
          "Link to the most relevant page of your website",
        ],
      },
      {
        h: "2. Get your website basics right",
        p: ["Your website tells Google what you do and where. Check each of these:"],
        list: [
          "A unique title tag and meta description on every page, mentioning your service and area naturally",
          "One clear H1 per page that says what the page is about",
          "A dedicated page for each main service, rather than one long list",
          "Your business name, address and phone number (NAP) on the contact page and footer",
          "An embedded map and opening hours on the contact page",
          "Mobile-friendly design and fast loading, since most local searches happen on phones",
          "Click-to-call and simple contact forms",
        ],
      },
      {
        h: "3. Add structured data",
        p: [
          "Structured data (schema markup) is code that spells out your business details for search engines: name, address, phone, hours, services and area served. It helps Google connect your website with your Business Profile and understand exactly what you offer.",
          "Use the LocalBusiness type (or a more specific one, like Plumber or HairSalon), and make sure the details match your profile exactly.",
        ],
      },
      {
        h: "4. Keep your details consistent everywhere",
        p: [
          "Your business details appear on many sites: directories, social profiles, maps and industry listings. These mentions are called citations. Make sure your name, address and phone number are identical everywhere, including small details like \"Street\" vs \"St.\".",
        ],
        list: [
          "Apple Maps (Business Connect) and Bing Places",
          "Yelp, Facebook and Instagram",
          "Industry directories for your trade",
          "Your local chamber of commerce",
        ],
      },
      {
        h: "5. Earn genuine reviews",
        p: [
          "Reviews influence both rankings and whether people choose you. Ask every happy customer, make it easy with a direct review link, and reply to every review, good or bad, politely and quickly.",
          "Never buy reviews, write them yourself or offer rewards for positive ones. It breaks Google's rules and US consumer protection law, and it can get your profile suspended.",
        ],
      },
      {
        h: "6. Create genuinely useful local content",
        p: [
          "Write content that answers the questions your customers actually ask: prices, timelines, how to choose, what to expect. If you serve several towns, create pages that are genuinely useful for each one, with real details, not copies with the town name swapped.",
          "Photos of local projects, short case studies and FAQs about your service all help Google, and they help customers trust you.",
        ],
      },
      {
        h: "7. Track your progress",
        list: [
          "Google Search Console: which searches show your site and which pages get clicks",
          "Google Business Profile insights: calls, direction requests and website visits",
          "Analytics: which pages lead to inquiries",
          "A simple monthly check of your rankings for your main services in your area",
        ],
        p: [],
      },
      {
        h: "Common local SEO mistakes",
        list: [
          "Using a virtual office or fake address to appear in another city",
          "Keyword-stuffing your business name",
          "Different phone numbers on different sites",
          "One homepage trying to rank for every service",
          "Slow, hard-to-use mobile pages",
          "Ignoring or arguing with negative reviews",
        ],
        p: [],
      },
      {
        h: "Keep it steady",
        p: [
          "Local SEO is not a one-time task. The businesses that win are usually the ones that keep adding photos, collecting reviews and improving their pages month after month. A fast, well-structured website gives all of that work a solid home, which is what every WebWorry site is built to be.",
        ],
      },
    ],
    relatedServices: ["seo-services", "website-design"],
    relatedPosts: ["website-launch-checklist", "do-small-businesses-need-a-website"],
  },
  {
    slug: "do-small-businesses-need-a-website",
    title: "Do Small Businesses Still Need a Website in 2026?",
    metaTitle: "Do Small Businesses Still Need a Website in 2026?",
    description:
      "Social media is great, but is it enough? Why most small businesses still need their own website in 2026, what it should include and what it costs.",
    date: "2026-12-16",
    readMinutes: 7,
    tag: "Strategy",
    keywords: ["do small businesses need a website", "why my business needs a website", "website vs social media for small business"],
    sections: [
      {
        h: "The short answer: yes, for most businesses",
        p: [
          "Social media, marketplaces and Google Business Profiles are all useful. But for most small businesses, a website is still the one place online you fully control, and the place customers go to decide whether you're the real deal.",
          "That doesn't mean you need a big, expensive site. It means you need a clear, fast, trustworthy home on the web that works for you around the clock.",
        ],
      },
      {
        h: "You don't own your social media",
        p: [
          "Social platforms are rented land. Algorithms change and your reach drops overnight. Accounts get hacked, restricted or suspended, sometimes by mistake. Platforms can change their rules, add fees or simply fade in popularity.",
          "Your website and domain are yours. No algorithm decides whether your customers see your services, and nobody can switch it off because a rule changed.",
        ],
      },
      {
        h: "Customers check before they buy",
        p: [
          "Before people call a plumber, book a salon or hire a consultant, they look the business up. They want to know what you offer, roughly what it costs, where you work and whether you look trustworthy.",
          "A clear website answers those questions before they are asked. A business with no website, or a broken one, often loses the customer to a competitor that simply looked more established.",
        ],
      },
      {
        h: "You show up when people search",
        p: [
          "Social posts rarely appear when someone searches Google for a service. A website with the right structure can: each service page can appear for the searches your customers actually make, like \"emergency plumber in Denver\" or \"balayage salon near me\".",
          "Your website also strengthens your Google Business Profile, which helps you appear in the local map results.",
        ],
      },
      {
        h: "A website does work that social media can't",
        list: [
          "Explains your services, prices and process in one organized place",
          "Takes inquiries, bookings or orders at any hour",
          "Builds trust with reviews, photos and clear policies",
          "Gives you a professional email address and a link to put on cards, vans and invoices",
          "Collects data you own, such as inquiries and newsletter sign-ups",
        ],
        p: [],
      },
      {
        h: "When you might not need one yet",
        p: [
          "If you sell only through a marketplace you're happy with, or you're fully booked through referrals and don't plan to grow, a website may not be urgent. Even then, a simple one-page site protects your name and gives people somewhere to check you out.",
        ],
      },
      {
        h: "What a small business website needs",
        p: ["You don't need dozens of pages. Start with the essentials:"],
        list: [
          "A homepage that says clearly what you do, for whom and where",
          "A services or products page, ideally with prices or \"from\" prices",
          "An about section that shows the real people behind the business",
          "A contact page with a form, phone, map and opening hours",
          "Mobile-friendly design and fast loading",
          "Basic SEO so Google understands each page",
        ],
      },
      {
        h: "What it costs",
        p: [
          "A website doesn't have to be expensive. DIY builders charge a monthly fee and take your time; freelancers and agencies typically charge hundreds to thousands of dollars. With WebWorry, a professional Starter site of up to five pages is $100, and you own it.",
          "Start small, see what your customers ask about, and grow the site as your business grows.",
        ],
      },
    ],
    relatedServices: ["website-design", "seo-services"],
    relatedPosts: ["what-does-a-100-dollar-website-include", "local-seo-checklist-small-business-website"],
  },
  {
    slug: "how-to-choose-a-web-developer",
    title: "How to Choose a Web Developer (Without Overpaying)",
    metaTitle: "How to Choose a Web Developer or Web Design Company",
    description:
      "Hiring a web developer? Use this step-by-step checklist to compare portfolios, pricing, communication and ownership, and avoid the most common mistakes.",
    date: "2026-12-15",
    readMinutes: 8,
    tag: "Hiring guide",
    keywords: ["how to choose a web developer", "hire a web developer", "choosing a web design company", "questions to ask a web designer"],
    sections: [
      {
        h: "Start with your goal",
        p: [
          "Before you talk to anyone, write down what the website must do for your business. Get phone calls? Take bookings? Sell products? Look credible to investors? A clear goal makes quotes easier to compare, and it stops you paying for features you don't need.",
          "Also note your budget range, your deadline, and any must-haves such as a particular booking tool or payment provider.",
        ],
      },
      {
        h: "Decide what kind of provider you need",
        list: [
          "A small studio or freelancer for a straightforward business website",
          "An agency for large, multi-department projects with strategy and marketing included",
          "A software development team for web apps, portals and custom systems",
        ],
        p: ["Matching the provider to the job is the easiest way to avoid overpaying, or underbuying."],
      },
      {
        h: "Check real work, not just promises",
        p: [
          "Look at live websites they've built, not just screenshots. Open them on your phone. Are they fast? Easy to use? Do they look like they belong to different businesses, or does everything look the same?",
          "Ask if you can see work similar to what you need. A developer who has built booking sites before will usually do a better booking site.",
        ],
      },
      {
        h: "Get a written scope and fixed price",
        p: ["A professional quote spells out exactly what you get. It should include:"],
        list: [
          "Number of pages and what each one contains",
          "Design approach: theme, tailored theme or fully custom",
          "Features and integrations",
          "Who provides the text and photos",
          "How many revision rounds are included",
          "Timeline and payment milestones",
          "What happens after launch: support, hosting, updates",
        ],
      },
      {
        h: "Make sure you will own your website",
        p: [
          "This is the question people forget. Your domain name should be registered in your name. You should own your content and have access to the site and hosting. Ask directly: \"If we stop working together, what do I keep?\" The answer should be clear and in writing.",
        ],
      },
      {
        h: "Test how they communicate",
        p: [
          "How quickly do they reply? Do they explain things in plain English? Do they ask good questions about your business? The way a provider communicates before you pay is usually the best version of how they'll communicate after.",
        ],
      },
      {
        h: "Questions to ask before you hire",
        list: [
          "Who will design and build my site, and who do I talk to?",
          "Can I see a draft before it goes live?",
          "Is the site mobile-friendly and fast? How do you test that?",
          "What SEO basics are included?",
          "Can I update text and photos myself afterwards?",
          "What does it cost each year after launch?",
          "What happens if I need changes six months from now?",
        ],
        p: [],
      },
      {
        h: "Red flags",
        list: [
          "Guaranteed number-one rankings or \"page one in 30 days\"",
          "No written scope, or pressure to sign today",
          "Full payment upfront with nothing in writing",
          "Refusing to say who owns the domain and site",
          "A portfolio with no live links",
          "Very slow or vague replies before you've even paid",
        ],
        p: [],
      },
      {
        h: "Does location matter?",
        p: [
          "Great developers work everywhere. What matters is clear communication, overlapping hours for calls and transparent pricing. WebWorry is based in Pakistan and works with US clients remotely: we price in USD, put everything in writing and schedule calls around your business hours.",
        ],
      },
      {
        h: "Start small if you're unsure",
        p: [
          "If you can't decide, start with a small project. A starter website or a single landing page shows you how a provider communicates and delivers, with very little risk. If it goes well, you've found your partner; if not, you've lost little.",
        ],
      },
    ],
    relatedServices: ["web-development", "software-development"],
    relatedPosts: ["how-much-does-a-website-cost", "web-development-vs-web-design"],
  },
  {
    slug: "website-launch-checklist",
    title: "Website Launch Checklist: 25 Things to Check Before Going Live",
    metaTitle: "Website Launch Checklist: 25 Things to Check Before Going Live",
    description:
      "Use this website launch checklist to check content, mobile design, speed, SEO, forms, legal pages and analytics before your new website goes live.",
    date: "2026-12-14",
    readMinutes: 8,
    tag: "Checklist",
    keywords: ["website launch checklist", "pre-launch website checklist", "things to check before launching a website"],
    sections: [
      {
        h: "Why a launch checklist matters",
        p: [
          "Launch day is when real customers see your site for the first time, and first impressions stick. A broken form, a typo in your phone number or a page Google can't index can quietly cost you inquiries for months before anyone notices.",
          "Work through this checklist the week before you go live. Most items take minutes, and together they catch the problems that matter most.",
        ],
      },
      {
        h: "Content",
        list: [
          "1. Read every page out loud to catch typos and awkward sentences",
          "2. Check your phone number, email, address and hours on every page they appear",
          "3. Replace every placeholder text and sample image",
          "4. Make sure prices and offers are current",
          "5. Give every page one clear call to action: call, book, buy or inquire",
        ],
        p: [],
      },
      {
        h: "Design and mobile",
        list: [
          "6. Open the site on a real phone, not just a resized desktop window",
          "7. Check menus open and close, and buttons are easy to tap",
          "8. Make sure text is readable without zooming",
          "9. Check images are sharp and not stretched or cropped badly",
          "10. Test in at least two browsers, such as Chrome and Safari",
        ],
        p: [],
      },
      {
        h: "Speed",
        list: [
          "11. Run your homepage through Google PageSpeed Insights",
          "12. Compress large images and use modern formats like WebP or AVIF",
          "13. Remove apps, plugins or scripts you don't need",
        ],
        p: ["Fast sites keep visitors and rank better, especially on mobile networks."],
      },
      {
        h: "Forms and links",
        list: [
          "14. Submit every form and confirm the message arrives in the right inbox",
          "15. Check the thank-you message or page after submitting",
          "16. Click every link and button to catch broken ones",
          "17. Test click-to-call and WhatsApp buttons on a phone",
        ],
        p: [],
      },
      {
        h: "SEO basics",
        list: [
          "18. Give each page a unique title (around 60 characters) and meta description (around 155)",
          "19. Use one H1 per page and logical headings below it",
          "20. Add descriptive alt text to images",
          "21. Make sure an XML sitemap exists and robots.txt isn't blocking the site",
          "22. Check HTTPS works and the non-www and www versions redirect to one address",
        ],
        p: [],
      },
      {
        h: "Legal and trust",
        list: [
          "23. Add a Privacy Policy that matches what your site actually collects",
          "24. Add Terms if you sell or take bookings online",
        ],
        p: ["Add your real business details, policies and any genuine reviews. They help customers trust you on their first visit."],
      },
      {
        h: "Tracking",
        list: ["25. Install analytics and set up Google Search Console before launch, so you have data from day one"],
        p: [],
      },
      {
        h: "On launch day",
        p: [
          "Point your domain to the new site, then recheck the essentials on the live address: forms, HTTPS and a quick look on your phone. Submit your sitemap in Google Search Console and update the website link on your Google Business Profile and social profiles.",
        ],
      },
      {
        h: "In the first month",
        p: [
          "Check Search Console for crawl errors, look at which pages people visit, and ask a few customers what they found confusing. Small fixes in the first month often have the biggest effect on inquiries.",
          "Every WebWorry website goes through this checklist before launch, so you don't have to do it alone.",
        ],
      },
    ],
    relatedServices: ["seo-services", "website-redesign"],
    relatedPosts: ["local-seo-checklist-small-business-website", "what-does-a-100-dollar-website-include"],
  },
];

/** Every post, newest first, with the in-depth sections from lib/postsMore.ts merged in. */
export const posts: Post[] = [...guidePosts, ...basePosts, ...costPosts].map(withExtras).sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
