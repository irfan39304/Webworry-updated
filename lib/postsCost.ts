import type { Post } from "./posts";

/**
 * Cost guides for specific industries and buying decisions.
 * Price ranges for other providers are typical published ranges (checked December 2026),
 * not quotes. Re-check them once a year and keep them as ranges, never as exact claims.
 */
export const costPosts: Post[] = [
  {
    slug: "restaurant-website-cost",
    title: "How Much Does a Restaurant Website Cost in 2026?",
    metaTitle: "How Much Does a Restaurant Website Cost? (2026 Prices)",
    description:
      "Restaurant website prices in 2026: DIY builders, restaurant platforms, freelancers and agencies compared, plus what a small restaurant actually needs online.",
    date: "2026-12-21",
    readMinutes: 7,
    tag: "Pricing guide",
    keywords: ["restaurant website cost", "how much does a restaurant website cost", "restaurant website price", "cafe website cost"],
    sections: [
      {
        h: "The short answer",
        p: [
          "A restaurant website can cost almost nothing if you build it yourself, or $10,000 and up if an agency builds a custom one. Most independent restaurants and cafés land somewhere between those two, and the right number depends far more on what you need the site to do than on how fancy it looks.",
          "Typical published ranges right now: DIY builders cost little or nothing upfront and roughly $17 to $159 a month. Freelancers usually charge $1,500 to $4,000 for a restaurant site. Custom agency builds commonly run $3,000 to $10,000, and some quote much more. Restaurant marketing platforms often charge a monthly fee of $199 or more, sometimes with a setup fee on top.",
          "Our Starter restaurant website is $100 for up to three pages. We'll come back to what that does and doesn't include, so you can compare it fairly.",
        ],
      },
      {
        h: "What a small restaurant actually needs",
        p: [
          "Before comparing prices, it helps to know what the job is. For most independent restaurants it's surprisingly small. People land on your site from Google or Maps with three questions: what's on the menu, are you open, and how do I get there or book. Everything else is a bonus.",
        ],
        list: [
          "A menu page written as real text, with prices and dietary notes, not a PDF or a photo",
          "Opening hours, address, parking and a map near the top of the page",
          "One clear way to book: your booking tool, a phone number or WhatsApp",
          "A handful of good photos of the food and the room",
          "Your phone number as a tap-to-call link on mobile",
        ],
      },
      {
        h: "Option 1: Build it yourself",
        p: [
          "Website builders let you pick a template and drag your content in. Upfront cost is low and you control everything.",
          "The catch is time and finish. Typing up a menu, sizing photos and fixing how it looks on a phone takes longer than most owners expect, usually in the evenings after a long shift. And the monthly fee never stops: over three years even a mid-tier plan adds up to several hundred dollars.",
        ],
        list: [
          "Upfront: $0 to about $100",
          "Ongoing: roughly $17 to $159 a month depending on plan",
          "Good fit if: you enjoy this kind of work and have the time",
        ],
      },
      {
        h: "Option 2: Restaurant website platforms",
        p: [
          "Several companies sell websites made only for restaurants, often bundled with online ordering, loyalty or marketing. They can be good value if you'll actually use the ordering and marketing tools.",
          "If you only need a menu, hours and a booking link, you may be paying every month for features you don't use. Read the contract carefully: check whether you own the domain and the content, and what happens if you cancel.",
        ],
        list: [
          "Typical cost: around $199 a month and up, sometimes with a setup fee",
          "Good fit if: you want commission-free online ordering in the same package",
        ],
      },
      {
        h: "Option 3: Freelancers and agencies",
        p: [
          "A freelancer or agency builds the site for you. A good one saves you time and gives you something that looks properly finished. Prices vary widely because experience, location and scope vary widely.",
          "Freelancers usually quote $1,500 to $4,000 for a restaurant site. Agencies usually start higher, around $3,000 to $10,000, because you're paying for a team and project management as well as the build.",
        ],
      },
      {
        h: "Option 4: A fixed-price package",
        p: [
          "This is where WebWorry sits. You choose a restaurant theme (or ask for a custom design), send us your menu, photos and logo, and we build it for a fixed price. Starter is $100 for up to three pages, which for most restaurants means home, menu and contact. Business is $199 for up to eight pages if you want separate pages for events, catering or private dining.",
          "What's not in that price: your domain and hosting (usually around $10 to $30 a year each), and online ordering, which we quote separately if you need it. We'd rather tell you that now than surprise you later.",
        ],
      },
      {
        h: "The costs people forget",
        list: [
          "Domain name renewal every year",
          "Hosting, if it isn't included in a platform fee",
          "Online ordering commissions or software fees",
          "Photography, if you want professional food photos",
          "Updating the menu when prices or dishes change",
        ],
        p: ["Ask every provider to list these in writing. Then add everything up over three years. That's the only fair way to compare a one-off price with a monthly one."],
      },
      {
        h: "So what should you spend?",
        p: [
          "If you mainly need people to find your menu and your door, a small, fast, well-built site is enough, and it shouldn't cost thousands. Spend the money you save on good photos and on keeping your Google Business Profile up to date, because that's where many diners will see you first.",
          "If online ordering is central to how you make money, it's worth paying for a proper ordering system and choosing your website around it.",
        ],
      },
    ],
    relatedServices: ["website-design", "seo-services", "landing-page-design"],
    relatedPosts: ["how-much-does-a-website-cost", "local-seo-checklist-small-business-website"],
  },

  {
    slug: "plumber-contractor-website-cost",
    title: "How Much Does a Plumber or Contractor Website Cost?",
    metaTitle: "How Much Does a Plumber Website Cost? Contractor Pricing Guide",
    description:
      "What plumbers, electricians, HVAC techs and contractors pay for a website in 2026, what actually brings in calls, and where you can save money.",
    date: "2026-12-21",
    readMinutes: 7,
    tag: "Pricing guide",
    keywords: ["plumber website cost", "contractor website cost", "how much does a plumbing website cost", "hvac website cost", "electrician website cost"],
    sections: [
      {
        h: "The short answer",
        p: [
          "Most independent plumbers and contractors spend somewhere between a few hundred dollars and $4,500 on a website, plus small yearly costs. Builders made for trades cost about $9 to $20 a month. A custom site from a designer typically costs $1,500 to $4,500 upfront. Our Starter site is $100 for up to three pages.",
          "The more useful question is what the site needs to do. For a trade business, a website has one job: turn a Google search into a phone call. Anything that doesn't help with that is optional.",
        ],
      },
      {
        h: "What actually gets you calls",
        p: [
          "Think about how people find a plumber. Something is leaking, they search on their phone, they look at two or three results for about ten seconds each, and they call the one that looks local, legit and easy to reach. Your website should be built for that ten seconds.",
        ],
        list: [
          "Your phone number as a big tap-to-call button that stays on screen",
          "The towns and neighborhoods you cover, written out in plain words",
          "License number, insurance and any guarantees, near the top",
          "Real photos of your work, your van and your team",
          "A short quote form: job type, ZIP code, urgency, and a photo",
          "Reviews, or a link to your Google reviews",
        ],
      },
      {
        h: "Option 1: Trade website builders",
        p: [
          "Some builders are made for trades and come with templates for plumbers, roofers and HVAC. At roughly $9 to $20 a month they're cheap to start, and for a solo operator they can be enough.",
          "You'll still need to write the content and set it up yourself, and the site stays tied to that company for as long as you pay. Over three years, $20 a month is $720.",
        ],
      },
      {
        h: "Option 2: Field-service software websites",
        p: [
          "If you already use job management software for scheduling and invoicing, check whether it offers a website add-on. It can be convenient because booking requests flow straight into your schedule.",
          "These sites are often basic and look alike from one company to the next, and the price is usually part of a larger monthly plan. Fine if you're already paying for it; less so as a reason to sign up.",
        ],
      },
      {
        h: "Option 3: A custom site from a designer",
        p: [
          "A local designer or agency will typically charge $1,500 to $4,500 for a contractor website, more if you want many service-area pages or ongoing SEO work. You get something tailored to you, and a good designer will understand how trade customers search.",
          "Check that the quote says who owns the domain and the site, and whether hosting and updates are monthly fees.",
        ],
      },
      {
        h: "Option 4: A fixed-price package",
        p: [
          "Our FixIt Pro and Greenleaf themes were designed specifically for trades: a sticky call button, trust badges, a services grid and a quote form. Starter is $100 for up to three pages (home, services, contact). Business is $199 for up to eight pages, which is usually what you want if you'd like separate pages for each service or for the main towns you cover.",
          "Domain and hosting are separate, usually around $10 to $30 a year each. We don't charge a monthly fee for the website itself.",
        ],
      },
      {
        h: "Should you pay for service-area pages?",
        p: [
          "If you cover several towns, a short page for each one can help you show up when people in those towns search. But only if each page is genuinely about that area: the jobs you do there, how quickly you get there, local landmarks or common problems. Pages that just swap the town name are easy for Google to spot and don't help much.",
          "Start with your main service area on the homepage and add area pages for the two or three towns that bring the most work.",
        ],
      },
      {
        h: "Your Google Business Profile matters as much as the website",
        p: [
          "For local trades, the map results often get the call before any website does. Your Google Business Profile is free. Fill it in completely, add photos, ask happy customers for reviews, and make sure the name, address and phone number match your website exactly. A good website and a strong profile work together.",
        ],
      },
    ],
    relatedServices: ["website-design", "seo-services", "website-redesign"],
    relatedPosts: ["local-seo-checklist-small-business-website", "how-much-does-a-website-cost"],
  },

  {
    slug: "salon-website-cost",
    title: "How Much Does a Salon Website Cost? Salons, Barbers and Spas",
    metaTitle: "How Much Does a Salon Website Cost? (Salons, Barbers & Spas)",
    description:
      "What salons, barbershops and spas pay for a website, whether your booking app's free page is enough, and what to include so new clients actually book.",
    date: "2026-12-21",
    readMinutes: 6,
    tag: "Pricing guide",
    keywords: ["salon website cost", "how much does a salon website cost", "barber shop website cost", "spa website cost"],
    sections: [
      {
        h: "The short answer",
        p: [
          "A salon website can cost nothing (your booking app's free profile page), roughly $4 to $40 a month on a DIY builder, $1,000 to $3,000 from a typical freelancer, or more from an agency. Our Starter salon website is $100 for up to three pages, with your booking app linked on every page.",
        ],
      },
      {
        h: "Isn't my booking app page enough?",
        p: [
          "Most booking apps give you a free profile page, and it's genuinely useful: people can see services and book. But it's their page, not yours. It sits on their domain, looks like every other salon on the app, and often shows other businesses nearby.",
          "A website of your own does a few things the booking page can't. It shows up in Google for searches like \"balayage near me\" or \"fade barber in [your town]\". It lets you show your best work the way you want. And it's yours, whichever booking app you use next year.",
          "The best setup is both: your own website for being found and making a first impression, with a \"Book now\" button that goes straight to your booking app.",
        ],
      },
      {
        h: "What a salon website should include",
        list: [
          "A gallery of your best work, sorted by service: cuts, color, nails, lashes, facials",
          "A price list, even if it's just \"from\" prices",
          "Your booking link on every page, in the same place",
          "The team, with photos, names and what each person specializes in",
          "Location, parking and opening hours",
          "Links to Instagram and your Google reviews",
        ],
        p: [],
      },
      {
        h: "Comparing your options",
        p: [
          "DIY builders are cheap upfront and flexible, but it takes time to make a salon site look as good as your work does. Freelancers vary hugely; look at their portfolio for other beauty businesses. Agencies are usually more than a small salon needs.",
          "With us, Starter ($100) covers home, services and prices, and a book page. Business ($199) adds room for a full gallery, team profiles and separate pages for, say, bridal or men's grooming. Domain and hosting are separate, usually around $10 to $30 a year each.",
        ],
      },
      {
        h: "Should you show prices online?",
        p: [
          "Yes, in almost every case. Salon owners often worry that prices will put people off, but the opposite usually happens: people who can't find a price assume it's expensive, or message to ask and then never book. \"From\" prices are enough. They set expectations without locking you into a number for complicated color work.",
        ],
      },
      {
        h: "A note on photos",
        p: [
          "Your photos do more selling than any text on the site. Phone photos are fine if the light is good: shoot near a window, against a plain background, and get the client's permission before posting. A consistent look across the gallery matters more than an expensive camera.",
        ],
      },
    ],
    relatedServices: ["website-design", "seo-services", "website-redesign"],
    relatedPosts: ["do-small-businesses-need-a-website", "local-seo-checklist-small-business-website"],
  },

  {
    slug: "dental-website-cost",
    title: "How Much Does a Dental Website Cost? A Guide for Practices",
    metaTitle: "How Much Does a Dental Website Cost? (Practice Owner's Guide)",
    description:
      "Dental and medical practice website costs in 2026: specialist agencies, DIY builders and fixed-price options, plus what patients look for and what to avoid.",
    date: "2026-12-21",
    readMinutes: 7,
    tag: "Pricing guide",
    keywords: ["dental website cost", "dentist website cost", "how much does a dental website cost", "medical practice website cost"],
    sections: [
      {
        h: "The short answer",
        p: [
          "Dental websites are sold in a very wide price range. A DIY builder costs a monthly fee. Freelancers typically charge $1,000 to $3,000 for a small business site. Specialist dental and medical marketing agencies often charge more, and many bundle the website with a monthly marketing fee. Our Starter practice website is $100 for up to three pages.",
          "The right choice depends on whether you're buying a website or a marketing service. Those are different things, and it helps to price them separately.",
        ],
      },
      {
        h: "What patients look for on a practice website",
        p: [
          "New patients are often anxious, and many are comparing two or three practices. The questions they want answered are practical ones:",
        ],
        list: [
          "Do you take my insurance? Which plans, and what if I'm not insured?",
          "Are you accepting new patients, and how soon can I be seen?",
          "Who will treat me? Names, photos and qualifications",
          "Do you offer the treatment I need (implants, Invisalign, emergency care)?",
          "Where are you, where do I park, and when are you open?",
          "How do I book or request an appointment?",
        ],
      },
      {
        h: "Specialist agencies: what you're paying for",
        p: [
          "Dental marketing agencies know the industry and often handle more than the website: ads, review management, social media and SEO. That can be valuable if you want someone else to run your marketing.",
          "If you mainly need a clear, professional website, look closely at the contract. Monthly website fees, long minimum terms, and agencies keeping ownership of the site or domain are all common. Ask what happens if you leave.",
        ],
      },
      {
        h: "A fixed-price website",
        p: [
          "Our CareWell theme was designed for dental and health practices: calm colors, a big appointment button, insurance badges and doctor profiles. Starter is $100 for up to three pages. Most practices choose Business ($199, up to eight pages) or Growth ($349, up to twelve) so each main treatment gets its own page, which also helps you show up when people search for that treatment.",
          "Domain and hosting are separate, usually around $10 to $30 a year each. Online booking integrations and patient portals are quoted separately.",
        ],
      },
      {
        h: "Patient privacy and contact forms",
        p: [
          "In the US, health information is protected by HIPAA. A standard website contact form sends an email and isn't designed to handle medical details. Keep your appointment request form short (name, phone, preferred time, new or existing patient) and add a line asking people not to include medical information.",
          "If you need patients to submit health information online, use a HIPAA-compliant form or patient portal provider, and link to it from your website. We can set that link up; the provider handles the compliance.",
        ],
      },
      {
        h: "Accessibility",
        p: [
          "Your patients range from children to people in their eighties. Large readable text, strong color contrast, clear buttons and a site that works with screen readers aren't extras for a healthcare website. They're the basics, and they should be included whatever you pay.",
        ],
      },
    ],
    relatedServices: ["website-design", "seo-services", "website-redesign"],
    relatedPosts: ["how-to-choose-a-web-developer", "local-seo-checklist-small-business-website"],
  },

  {
    slug: "real-estate-agent-website-cost",
    title: "How Much Does a Real Estate Agent Website Cost?",
    metaTitle: "How Much Does a Real Estate Agent Website Cost? (2026)",
    description:
      "Realtor website costs compared: brokerage pages, IDX platforms, custom builds and fixed-price sites, plus what actually wins listings from sellers.",
    date: "2026-12-21",
    readMinutes: 6,
    tag: "Pricing guide",
    keywords: ["real estate agent website cost", "realtor website cost", "how much does a realtor website cost", "real estate website price"],
    sections: [
      {
        h: "The short answer",
        p: [
          "Real estate agents usually choose between four options: the free profile on their brokerage's site, a real estate website platform with a monthly subscription, a custom site from a designer, or a fixed-price site of their own. Custom builds typically start in the low thousands, and platforms charge every month. Our Starter agent website is $100 for up to three pages.",
        ],
      },
      {
        h: "Your brokerage page vs your own website",
        p: [
          "Your brokerage profile is free and carries the brokerage's name, which helps. But if you move brokerages, it disappears, along with everything you built on it. It also looks the same as every other agent's profile.",
          "Your own website follows you through your career. It's where you build your personal brand, collect direct leads and show sellers why they should list with you specifically. Check your brokerage's branding rules, then use both.",
        ],
      },
      {
        h: "Do you need IDX listings?",
        p: [
          "IDX lets you show MLS listings on your own site. Real estate platforms often sell it as essential, and for agents who get a lot of buyer traffic it can be.",
          "But many agents get most of their business from sellers and referrals, not from strangers searching listings on an agent's site. Buyers mostly browse the big portals. If that's you, you might get more from a strong seller page, neighborhood guides and featured listings than from a full IDX feed and the monthly fee that comes with it.",
          "We can add IDX as a custom feature. It depends on your MLS and your IDX provider, so we quote it after checking what you have access to.",
        ],
      },
      {
        h: "What wins listings",
        list: [
          "A page for sellers: how you price, market and sell a home, and what working with you is like",
          "Recently sold homes, with real results where you're allowed to share them",
          "Neighborhood guides for the areas you know best",
          "Reviews from past clients",
          "A real photo of you and a few honest lines about who you are",
        ],
        p: [],
      },
      {
        h: "Pricing it out over three years",
        p: [
          "Monthly platforms are easy to start but add up. Before choosing, add up the three-year total of each option, including setup fees, IDX fees, domain and hosting.",
          "With us: Starter is $100, Business is $199 and Growth is $349, with no monthly fee from us for the website. Domain and hosting are separate, usually around $10 to $30 a year each. IDX is quoted separately if you want it.",
        ],
      },
    ],
    relatedServices: ["website-design", "seo-services", "web-development"],
    relatedPosts: ["how-to-choose-a-web-developer", "how-much-does-a-website-cost"],
  },

  {
    slug: "gym-website-cost",
    title: "How Much Does a Gym Website Cost? Gyms, Studios and Trainers",
    metaTitle: "How Much Does a Gym Website Cost? (Gyms, Studios & Trainers)",
    description:
      "What gyms, fitness studios and personal trainers pay for a website, whether your gym software's website is enough, and what turns visitors into members.",
    date: "2026-12-21",
    readMinutes: 6,
    tag: "Pricing guide",
    keywords: ["gym website cost", "fitness website cost", "personal trainer website cost", "how much does a gym website cost"],
    sections: [
      {
        h: "The short answer",
        p: [
          "A gym or studio website typically costs roughly $4 to $40 a month on a DIY builder, $1,000 to $3,000 from a freelancer, and more from an agency. Gym management software sometimes includes a basic site. Our Starter gym website is $100 for up to three pages, and works with the booking software you already use.",
        ],
      },
      {
        h: "What makes people join",
        p: [
          "Most people looking at a gym website are on the fence. Some are nervous beginners, some are switching from another gym, and all of them are asking the same questions: what does it cost, when can I go, and will I fit in?",
        ],
        list: [
          "Membership prices, or at least a starting price",
          "A readable class timetable, or a link to live booking",
          "A free trial, intro class or consultation, with a short form",
          "Real photos of your space, equipment and coaches",
          "Who it's for: beginners, strength, classes, older members",
          "Location, parking and opening hours",
        ],
      },
      {
        h: "Is your gym software's website enough?",
        p: [
          "If your management software includes a website, it can be handy because schedules and sign-ups are built in. These sites tend to look generic, though, and give you less control over how you appear on Google.",
          "A common setup is your own website for the first impression and search, with buttons that link into your software for booking and payment. That way you keep the tools you rely on and still look like you.",
        ],
      },
      {
        h: "Personal trainers: start small",
        p: [
          "If you're a solo trainer, a one or three-page site is plenty: who you are, who you help, your packages, a couple of client results (with permission) and a consultation form. Our $100 Starter covers that. Spend the rest on content that shows what you know, like short videos or simple guides.",
        ],
      },
      {
        h: "Pricing with WebWorry",
        p: [
          "Our Pulse theme was designed for gyms and studios: bold, energetic, with a free-trial form and class schedule built in. Starter is $100 for up to three pages. Business ($199) adds room for separate class, coach and membership pages. Domain and hosting are separate, usually around $10 to $30 a year each.",
        ],
      },
    ],
    relatedServices: ["website-design", "landing-page-design", "seo-services"],
    relatedPosts: ["do-small-businesses-need-a-website", "website-launch-checklist"],
  },

  {
    slug: "cheap-website-design",
    title: "Cheap Website Design: What You Actually Get at Each Price",
    metaTitle: "Cheap Website Design: What You Get at Each Price Point",
    description:
      "Is cheap website design worth it? What you get at different price points, the shortcuts that make cheap sites bad, and how to spot a good deal.",
    date: "2026-12-21",
    readMinutes: 7,
    tag: "Buying guide",
    keywords: ["cheap website design", "affordable website design", "low cost website design", "cheap web design for small business"],
    sections: [
      {
        h: "Is a cheap website a bad website?",
        p: [
          "Not necessarily. A low price usually means one of two things: the scope is small, or corners are being cut. The first is fine. The second is what gives cheap websites their bad reputation. The trick is telling them apart before you pay.",
          "We sell a $100 website, so we have an obvious interest here. We'll try to be useful anyway, including about when a cheap site is the wrong choice.",
        ],
      },
      {
        h: "What you typically get at each price",
        list: [
          "Free to $40 a month: a DIY builder. You do the work; the result depends on your time and eye",
          "Around $100 to $300: a small, template-based site built for you. Fine if the scope is clear and the basics are done properly",
          "Around $1,000 to $3,000: a typical freelancer-built site, often with more custom design and more pages",
          "$5,000 and up: agencies, with strategy, custom design and project management",
        ],
        p: ["These are typical published ranges, not rules, and providers price very differently."],
      },
      {
        h: "Shortcuts that make cheap sites bad",
        p: ["When a cheap website disappoints, it's usually for one of these reasons. Ask about each one before you buy."],
        list: [
          "It isn't built for phones, or only partly works on them",
          "It's slow, because images are huge and nothing was optimized",
          "No SEO basics: missing titles, descriptions and headings",
          "Placeholder text or stock photos left in",
          "You don't own it: the provider keeps the domain, the hosting or the files",
          "Nobody answers after launch",
          "Hidden extras: hosting, revisions or \"premium\" features billed later",
        ],
      },
      {
        h: "How a low price can be done properly",
        p: [
          "Small, well-run studios keep prices low through scope, not shortcuts. Starting from a proven theme means the layout, spacing and mobile behavior are already done well, so the time goes into your content and branding. Limiting the number of pages keeps the work predictable. Fixed packages remove back-and-forth about pricing.",
          "That's how our $100 Starter works: up to three pages, built from one of our themes or a simple custom design, mobile-first, with SEO basics, a contact form and a WhatsApp button. Domain and hosting are separate.",
        ],
      },
      {
        h: "When a cheap website is the wrong choice",
        list: [
          "You need many pages, complex features or deep integrations from day one",
          "You need a full brand identity created from scratch",
          "You're in a field with strict compliance needs that require specialist tools",
          "You want ongoing marketing, ads or SEO work, not just a website",
        ],
        p: ["In those cases, a bigger budget buys you real extra work. That's a good reason to spend more."],
      },
      {
        h: "Questions to ask any budget provider",
        list: [
          "Can I see live websites you've built, on my phone?",
          "Exactly what's included, in writing?",
          "Who owns the domain, the content and the design when it's done?",
          "What does hosting cost, and who pays it?",
          "How many rounds of changes are included?",
          "What happens if I need help after launch?",
        ],
        p: [],
      },
    ],
    relatedServices: ["website-design", "web-development", "landing-page-design"],
    relatedPosts: ["what-does-a-100-dollar-website-include", "how-much-does-a-website-cost"],
  },

  {
    slug: "wix-vs-hiring-a-web-designer",
    title: "Wix vs Hiring a Web Designer: Which Is Right for Your Business?",
    metaTitle: "Wix vs Hiring a Web Designer: Cost, Time and Results",
    description:
      "Should you build your site on Wix or hire a web designer? A practical comparison of cost over three years, time, design, SEO and ownership.",
    date: "2026-12-21",
    readMinutes: 7,
    tag: "Buying guide",
    keywords: ["wix vs web designer", "should i use wix or hire a web designer", "diy website vs professional", "website builder vs web designer"],
    sections: [
      {
        h: "The short answer",
        p: [
          "Build it yourself on Wix (or Squarespace, or similar) if you enjoy the work, have the time and don't mind a monthly fee. Hire a designer if your time is better spent running the business, or if you've tried building it yourself and the result doesn't look right.",
          "Neither is better in general. They suit different people. Here's how to work out which one you are.",
        ],
      },
      {
        h: "Cost: look at three years, not one month",
        p: [
          "Website builders look cheap because the price is monthly. Designers look expensive because the price is upfront. To compare them fairly, add up three years of each.",
          "A builder plan suitable for a business, plus a domain and any paid apps, often adds up to several hundred dollars over three years, and the fees keep going after that. A designer might charge from around $100 for a small fixed package up to several thousand for a custom site, plus hosting and a domain each year. Our comparison pages have current figures for Wix, Squarespace and WordPress.com if you want the exact numbers.",
        ],
      },
      {
        h: "Time: the cost people forget",
        p: [
          "Building a good site on Wix takes longer than most people expect. Picking a template is quick. Writing every page, finding and resizing photos, setting up SEO, fixing the mobile layout and testing forms takes many hours. Ask yourself what those hours are worth to your business.",
          "Hiring someone still takes some of your time: you'll need to send your content and review drafts. But it's usually a few hours rather than a few weekends.",
        ],
      },
      {
        h: "Design and quality",
        p: [
          "Builder templates are well designed. The usual problem is what happens after: too many fonts, photos in different styles, text that's too long, and pages that look fine on a laptop but awkward on a phone. A designer's main value is often restraint and consistency.",
        ],
      },
      {
        h: "SEO and speed",
        p: [
          "Wix and other big builders handle the technical SEO basics reasonably well these days. What they can't do is write good titles, headings and content for you, and that's most of what local SEO comes down to.",
          "Builder sites can also get slow as you add apps, animations and large images. A hand-built site has fewer moving parts, which usually makes it faster.",
        ],
      },
      {
        h: "Ownership",
        p: [
          "This one is easy to miss. On a builder, you're renting: stop paying and the site goes offline, and you generally can't move it to another host. With a designer, ownership depends on the agreement. Make sure it says, in writing, that you own the domain, the content and the finished design.",
        ],
      },
      {
        h: "Choose a builder if…",
        list: [
          "You like design and writing, and have time to spare",
          "You need to change the site often and want to do it yourself",
          "Your budget is close to zero right now",
        ],
        p: [],
      },
      {
        h: "Hire a designer if…",
        list: [
          "Your time is worth more spent on customers",
          "You've tried a builder and it doesn't look professional",
          "You want something that's yours, without a monthly platform fee",
          "You'd like someone to handle SEO basics, speed and mobile properly",
        ],
        p: ["If you're stuck in the middle, a small fixed-price package is a low-risk way to try having it done for you."],
      },
    ],
    relatedServices: ["website-design", "web-development", "website-redesign"],
    relatedPosts: ["how-much-does-a-website-cost", "how-to-choose-a-web-developer"],
  },
];
