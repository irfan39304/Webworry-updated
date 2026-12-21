/**
 * Extra in-depth sections merged into each blog post (see lib/posts.ts).
 * `after` is the heading the new sections are inserted after; use "" to append at the end.
 * Keep claims general or checkable: no invented statistics.
 */
type Section = { h: string; p: string[]; list?: string[] };
export type Extra = { after: string; sections: Section[] };

export const postExtras: Record<string, Extra[]> = {
  "how-much-does-a-website-cost": [
    {
      after: "What actually drives the price",
      sections: [
        {
          h: "Example budgets for common small businesses",
          p: [
            "Prices make more sense with real situations in mind. These are typical shapes of project, not quotes, and every provider prices differently.",
            "The common thread: the more pages, custom features and original content you need, the more you'll pay, whoever builds it. A small, focused site that does one job well is often the best place to start.",
          ],
          list: [
            "A local service business (plumber, cleaner, salon) with home, services and contact pages: a small, focused site is usually enough to start getting calls",
            "A restaurant or café: menu, hours, location, photos and a booking or ordering link, often five to eight pages",
            "A consultant or professional firm: service pages, team bios, a few articles and a consultation form",
            "A small online shop: product pages, cart and checkout, payments, shipping rules, which puts it in a higher bracket",
            "A startup with a web app: design plus custom software, priced by scope and usually quoted separately from the marketing site",
          ],
        },
        {
          h: "Should you pay monthly or one-time?",
          p: [
            "Website builders and some agencies charge monthly. Others charge a one-time fee for the build, with domain, hosting and any updates billed separately.",
            "Monthly plans spread the cost and often include hosting and support, but they never stop, and if you cancel, the site usually goes with them. A one-time build costs more on day one but less over time, as long as you're clear who will host it and handle updates.",
            "Whichever you choose, add up the cost over three years, not just the first month. That's the fairest way to compare options that are billed differently.",
          ],
        },
      ],
    },
    {
      after: "How to get the best value",
      sections: [
        {
          h: "Frequently asked questions about website costs",
          p: [
            "Is a cheap website a bad website? Not necessarily. Price depends on scope as much as quality. A small site built on a proven theme can be excellent value; the risk is when a low price hides missing basics like mobile design, SEO setup or clear ownership.",
            "How long does a website last? Most small business sites are refreshed every three to five years as design trends, devices and the business itself change. Building on a modern, well-supported stack makes the site easier to update in the meantime.",
            "Can I start small and add more later? Yes, and it's often the smartest approach. Launch the pages that win customers now, measure what visitors do, then add pages, features or a store when the business needs them.",
          ],
        },
      ],
    },
  ],

  "what-does-a-100-dollar-website-include": [
    {
      after: "How the process works",
      sections: [
        {
          h: "A realistic timeline",
          p: [
            "Most Starter websites go live in about five to seven days. The biggest factor isn't the build; it's how quickly content and feedback come back. Having your text, logo and photos ready on day one is the single best way to launch faster.",
          ],
          list: [
            "Day 1: you share your business details, theme choice and any content you have, and we confirm the scope and price in writing",
            "Days 2–3: we adapt the theme to your brand and write or polish the page copy",
            "Days 4–5: you review the site on your own phone and computer and send changes",
            "Days 6–7: we make the revisions, run final speed and SEO checks, connect your domain and launch",
          ],
        },
        {
          h: "Theme or custom design?",
          p: [
            "Every theme is a complete, professionally designed homepage built for a specific kind of business. Starting from one is how a $100 price is possible: the layout, spacing and responsive behavior are already proven, so the work goes into making it yours.",
            "If none of the themes feel right, a custom design is also available from $100 for a focused Starter site. We'll talk through what you have in mind and confirm the scope in writing before anything starts.",
          ],
        },
      ],
    },
    {
      after: "Who a $100 website is perfect for",
      sections: [
        {
          h: "Five common worries, answered",
          p: [
            "\"Will it look cheap?\" It shouldn't. The themes are designed to premium standards, and your own photos, logo and words make the biggest difference to how professional the finished site feels.",
            "\"Will I be locked in?\" No. Ownership is agreed in writing before launch, and you're not tied to a builder subscription.",
            "\"What if I need changes later?\" Small updates can be quoted upfront, and you can upgrade to a bigger package when the business grows.",
            "\"Is it secure?\" Sites are built on a modern stack and served over HTTPS, with no plugins to keep patched.",
            "\"What if I don't have content?\" Tell us about your business and we'll help shape the copy. Licensed stock photos can fill gaps until you have your own.",
          ],
        },
      ],
    },
  ],

  "web-development-vs-web-design": [
    {
      after: "Skills and tools",
      sections: [
        {
          h: "A simple example: a bakery website",
          p: [
            "Imagine a local bakery wants a new site. The web designer decides how it should feel and work: warm colors, big photos of fresh bread, a menu that's easy to read on a phone and an order button that's always visible.",
            "The web developer turns that into a working site: code that loads fast on mobile data, an order form that actually sends messages, a menu that's real text Google can read, and a setup that's secure and easy to update.",
            "If only the design part is done well, the site looks lovely but may be slow or broken in places. If only the development is done well, it works but may not persuade anyone to order. The bakery needs both.",
          ],
        },
        {
          h: "Front end, back end and full stack",
          p: [
            "You'll often see developers described by which part of a site they work on. Front-end developers build what you see and click in the browser. Back-end developers build what happens behind the scenes: databases, accounts, payments and integrations. Full-stack developers do both.",
            "Most small business marketing websites are mainly front-end work with a few back-end pieces such as contact forms. Web apps, online stores with complex rules and custom software need much more back-end development.",
          ],
        },
      ],
    },
    {
      after: "Which should you hire?",
      sections: [
        {
          h: "How much each typically costs",
          p: [
            "When design and development are bought separately, you usually pay for each person's time, plus the time it takes them to coordinate. That's one reason agency projects cost more: several specialists are involved.",
            "For a straightforward small business site, a studio that handles both under one fixed price is usually the most cost-effective option. For complex software, expect design and development to be scoped separately, because the development work is usually the larger part.",
          ],
        },
      ],
    },
  ],

  "local-seo-checklist-small-business-website": [
    {
      after: "2. Get your website basics right",
      sections: [
        {
          h: "How to write a local service page",
          p: [
            "A strong service page answers the questions a local customer has, in the order they have them. It should make clear what you do, where you do it, roughly what it costs, why you can be trusted and how to get in touch.",
            "Write one page per main service rather than listing everything on one page. It helps customers find the right information and gives Google a clear page to show for each search.",
          ],
          list: [
            "A heading that names the service and the area, for example \"Emergency plumbing in Columbus\"",
            "A short opening that says who it's for and how quickly you can help",
            "What's included, typical prices or price ranges, and how the job works",
            "Proof: photos of real work, licenses and genuine reviews",
            "Towns and neighborhoods you cover",
            "A clear call to action with tap-to-call on mobile",
          ],
        },
      ],
    },
    {
      after: "5. Earn genuine reviews",
      sections: [
        {
          h: "How to ask for reviews (without being awkward)",
          p: [
            "The best time to ask is right after a job goes well, while the customer is happy and the experience is fresh. Make it easy: send a short message with a direct link to your review page.",
            "Never buy reviews, offer rewards for positive ones or write them yourself. It breaks platform rules and consumer protection law, and it can get your profile penalised.",
          ],
          list: [
            "Ask in person, then follow up with a link by text or email the same day",
            "Keep the message short and personal, and thank them by name",
            "Reply to every review, positive or negative, politely and promptly",
            "Use a negative review as a chance to show how you put things right",
          ],
        },
      ],
    },
    {
      after: "7. Track your progress",
      sections: [
        {
          h: "A 30-day local SEO plan",
          p: [
            "Local SEO is steady work rather than a one-off job. If you're starting from scratch, this order gets the most important pieces in place first.",
          ],
          list: [
            "Week 1: claim and complete your Google Business Profile, and check your name, address and phone number are identical everywhere",
            "Week 2: fix website basics: page titles, a page for each main service, mobile speed and tap-to-call",
            "Week 3: list your business on the main directories for your industry and area, and add structured data to your site",
            "Week 4: ask your last ten happy customers for a review, and set up Search Console to track what's working",
          ],
        },
      ],
    },
  ],

  "do-small-businesses-need-a-website": [
    {
      after: "A website does work that social media can't",
      sections: [
        {
          h: "Website vs social media vs Google Business Profile",
          p: [
            "These aren't either-or choices; each does a different job. Social media is great for staying in touch with people who already know you. A Google Business Profile helps you appear in local map results. A website is the place you control, where people go to decide whether to buy.",
            "The strongest setup uses all three, with the website at the center: your social posts and Business Profile link to it, and it holds the full story, your services, prices and contact options.",
          ],
          list: [
            "Social media: reach and community, but rules and algorithms can change overnight",
            "Google Business Profile: local visibility, reviews, directions and calls",
            "Website: your own space for detail, trust, search traffic and inquiries",
          ],
        },
        {
          h: "What happens without one",
          p: [
            "Without a website, people who hear about you have fewer ways to check you out. Some will find a competitor that looks more established instead. Others will see out-of-date information on third-party sites that you don't control.",
            "You also miss out on searches where people describe a problem rather than a business name, such as \"bathroom leak repair near me\" or \"birthday cake order\". Those searches are often where new customers come from.",
          ],
        },
      ],
    },
    {
      after: "What a small business website needs",
      sections: [
        {
          h: "How to get started this week",
          p: [
            "You don't need a big project to get going. A focused, professional site with a few pages can be live within a week if you have the basics ready.",
          ],
          list: [
            "Write down what you do, who for and where, in a few sentences",
            "Gather your logo, a handful of good photos and any reviews you already have",
            "Decide on the one action you want visitors to take: call, book, order or inquire",
            "Choose a domain name that matches your business name",
            "Pick a provider who gives you a written scope and a fixed price",
          ],
        },
      ],
    },
  ],

  "how-to-choose-a-web-developer": [
    {
      after: "Check real work, not just promises",
      sections: [
        {
          h: "How to evaluate a portfolio",
          p: [
            "Don't just look at screenshots. Open the live sites on your phone. Are they fast? Easy to read? Is it obvious what each business does and how to contact them? A beautiful design that loads slowly or hides the phone number won't help you.",
            "Look for work similar to yours in size and type. A developer who builds great online stores may not be the right fit for a simple local service site, and vice versa.",
          ],
          list: [
            "Test two or three of their live sites on your phone",
            "Run one through a free speed and SEO check",
            "Check the sites are still online and look maintained",
            "Ask what exactly they did on each project",
            "Ask if you can speak to a past client",
          ],
        },
      ],
    },
    {
      after: "Questions to ask before you hire",
      sections: [
        {
          h: "Comparing quotes side by side",
          p: [
            "Quotes often look different because they include different things. Before comparing prices, make sure each one covers the same scope: number of pages, who writes the content, revision rounds, SEO setup, forms, launch, domain, hosting and ownership.",
            "If one quote is much cheaper, find out what's missing. If one is much more expensive, ask what the extra pays for. Sometimes it's genuinely more work, such as custom illustrations or complex integrations; sometimes it's overhead you don't need.",
          ],
        },
        {
          h: "What a good contract should include",
          p: [
            "You don't need a long legal document for a small project, but you do need the key points in writing before you pay.",
          ],
          list: [
            "The scope: pages, features and what's not included",
            "The total price and payment schedule",
            "The timeline and what you need to provide, and by when",
            "How many revision rounds are included",
            "Who owns the design, code and content once you've paid",
            "What happens with hosting, domain and updates after launch",
          ],
        },
      ],
    },
  ],

  "website-launch-checklist": [
    {
      after: "Tracking",
      sections: [
        {
          h: "Accessibility checks",
          p: [
            "An accessible site is easier for everyone to use, and it reduces legal risk. You don't need to be an expert to catch the most common problems.",
          ],
          list: [
            "Text has enough contrast against its background to read easily",
            "Every meaningful image has a short description (alt text)",
            "Buttons and links say where they go, not just \"click here\"",
            "You can move through the page using only the Tab key and see where you are",
            "Form fields have visible labels, not just placeholder text",
            "Tap targets on mobile are big enough to hit with a thumb",
          ],
        },
        {
          h: "Security checks",
          p: [
            "Most small business sites aren't targeted directly; they're caught by automated attacks looking for easy weaknesses. A few basics go a long way.",
          ],
          list: [
            "The whole site loads over HTTPS with a valid certificate",
            "Admin logins use strong, unique passwords and two-factor authentication where available",
            "Forms have spam protection",
            "Test pages, staging links and old files are removed or hidden",
            "You know who has access to the domain, hosting and site, and you hold the main accounts",
          ],
        },
      ],
    },
    {
      after: "In the first month",
      sections: [
        {
          h: "Common launch mistakes to avoid",
          p: [
            "Most launch problems are small oversights rather than big failures. These are the ones that come up most often.",
          ],
          list: [
            "Leaving the site set to \"noindex\" from development, which keeps it out of Google",
            "Forgetting redirects from old page addresses, which loses existing traffic",
            "Contact forms that send to an old or unmonitored email address",
            "Placeholder text or sample images left on a page",
            "Not testing on a real phone over mobile data",
            "Launching late on a Friday with no one around to fix issues",
          ],
        },
      ],
    },
  ],
};

const words = (s: Section) => [s.h, ...s.p, ...(s.list ?? [])].join(" ").split(/\s+/).length;

/** Merge extra sections into a post's sections and recalculate reading time. */
export function withExtras<T extends { slug: string; readMinutes: number; sections: Section[] }>(post: T): T {
  const extras = postExtras[post.slug];
  if (!extras) return post;
  const sections = [...post.sections];
  for (const ex of extras) {
    const i = ex.after ? sections.findIndex((s) => s.h === ex.after) : -1;
    if (i === -1) sections.push(...ex.sections);
    else sections.splice(i + 1, 0, ...ex.sections);
  }
  const total = sections.reduce((n, s) => n + words(s), 0);
  return { ...post, sections, readMinutes: Math.max(post.readMinutes, Math.round(total / 220)) };
}
