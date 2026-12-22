import type { Post } from "./posts";

/**
 * Practical guides checked against primary sources (listed in `sources` and shown under each article).
 * Checked 22 December 2026. Re-check once a year: platform prices and Google's rules change.
 */
export const guidePosts: Post[] = [
  {
    slug: "get-your-business-on-google-maps",
    title: "How to Get Your Business on Google Maps: A Step-by-Step Guide",
    metaTitle: "How to Get Your Business on Google Maps (Step by Step)",
    description:
      "Add your business to Google Maps for free: create or claim your Google Business Profile, pass verification first time, and improve where you show up.",
    date: "2026-12-22",
    readMinutes: 6,
    tag: "Local SEO",
    keywords: ["how to get your business on google maps", "add business to google maps", "google business profile setup", "verify business on google"],
    sections: [
      {
        h: "The short answer",
        p: [
          "Go to business.google.com/add, enter your business details, and complete the verification step Google offers you. It's free. Once you're verified, your business can appear on Google Maps and in the map results on Google Search.",
          "Most of the work is in two places: passing verification, and filling in the profile properly afterwards. This guide covers both.",
        ],
      },
      {
        h: "Before you start: do you qualify?",
        p: [
          "A Google Business Profile is for businesses that meet customers in person, either at your place or at theirs. A salon, a restaurant and a plumber all qualify. A business that only operates online doesn't.",
          "Have these ready before you begin, and use exactly the same details on your website and social pages.",
        ],
        list: [
          "Your business name as it appears on your sign, van or paperwork, with no extra keywords added",
          "Your address, or the towns and ZIP codes you cover if you travel to customers",
          "A phone number that you answer, and your website address",
          "Your opening hours",
          "The category that best describes your main work",
        ],
      },
      {
        h: "Step 1: Check if you're already listed",
        p: [
          "Google sometimes creates a listing before the owner does. Search for your business name and city in Google Maps first.",
          "If you find it, choose \"Claim this business\", then \"Manage now\", and follow the steps. If somebody else has already verified it, such as a former employee or an old agency, you can't claim it directly. Request ownership from the current owner instead.",
          "Claiming the existing listing keeps its reviews and avoids a duplicate.",
        ],
      },
      {
        h: "Step 2: Create your profile",
        p: [
          "If you aren't listed, go to business.google.com/add and follow the on-screen steps. The part people get wrong is the address.",
          "If customers come to you, show your address. If you go to them and don't serve anyone at your address, remove it from the profile and list your service areas instead. This matters if you work from home. You can add up to 20 areas by city or ZIP code, and Google asks that the whole area stays within about two hours' drive of where you're based.",
        ],
      },
      {
        h: "Step 3: Get verified",
        p: [
          "Google decides which verification methods you're offered, and you can't change them. You might see phone or text, email, a live video call, a video recording or a postcard. After you finish, a review can take up to five business days.",
          "If you're asked for a video, plan it before you press record. It has to be filmed live on a phone in one unedited take of at least 30 seconds. It should show three things:",
        ],
        list: [
          "Where you are: a street sign, building number or a landmark nearby",
          "That the business exists: your shop sign, or your tools, equipment, branded van or business cards",
          "That you run it: unlock the premises or van, open the register or stockroom, or show a permit or invoice with the business name on it",
          "Keep faces, bank details and ID numbers out of the shot",
          "If you get a postcard, most codes arrive within 14 days and expire after 30. Don't edit your name, address or category, or request another code, while you wait",
        ],
      },
      {
        h: "Step 4: Fill in everything",
        p: [
          "Google says local results are based mainly on three things: relevance (how well your profile matches the search), distance (how far you are from the searcher) and prominence (how well known you are). You can't move closer to every customer, but you can work on the other two.",
        ],
        list: [
          "Pick the most specific main category you can",
          "Add accurate hours, including holidays",
          "Add real photos of your work, your team and the outside of your building",
          "Turn on the attributes that apply, such as parking or Wi-Fi",
          "Link to your website, so people can see prices and services before they call",
        ],
      },
      {
        h: "Step 5: Earn reviews, the right way",
        p: [
          "Google says the number of reviews and positive ratings both help local ranking. Ask every happy customer, soon after the job, and send them a direct link so it takes less than a minute.",
          "Reply to every review, including the bad ones. A calm, helpful reply tells future customers a lot. Never buy reviews or write your own. In the US, fake reviews can bring civil penalties, and Google removes them.",
        ],
      },
      {
        h: "Can you pay to rank higher?",
        p: [
          "No. Google states that there's no way to request or pay for a better local ranking. You can buy ads, but they're separate and labeled. Be careful with anyone who promises you the top spot on Maps.",
        ],
      },
      {
        h: "Where your website fits in",
        p: [
          "Your profile gets you found, and your website helps people decide. It also counts toward prominence, because Google looks at how many websites link to yours. Make sure the name, address and phone number match on both, and give each main service its own page.",
          "If you don't have a website yet, our Starter package is $100 for up to three pages, with basic on-page SEO built in. If you already have one, run it through our free website checker to see what's holding it back.",
        ],
      },
    ],
    relatedServices: ["seo-services", "website-design"],
    relatedPosts: ["local-seo-checklist-small-business-website", "do-small-businesses-need-a-website"],
    sources: [
      { name: "Google: Add or claim your Business Profile", url: "https://support.google.com/business/answer/2911778?hl=en" },
      { name: "Google: Verify your business", url: "https://support.google.com/business/answer/7107242?hl=en" },
      { name: "Google: Verify with a video recording", url: "https://support.google.com/business/answer/14271705?hl=en" },
      { name: "Google: Manage your service areas", url: "https://support.google.com/business/answer/9157481?hl=en" },
      { name: "Google: Improve your local ranking", url: "https://support.google.com/business/answer/7091?hl=en" },
    ],
  },
  {
    slug: "online-store-website-cost",
    title: "How Much Does an Online Store Cost to Build and Run in 2026?",
    metaTitle: "How Much Does an Online Store Cost? (2026 Prices)",
    description:
      "What a small online store costs in 2026: Shopify plans and card fees, freelancers and agencies, a worked first-year example, and ways to start for less.",
    date: "2026-12-22",
    readMinutes: 7,
    tag: "Pricing guide",
    keywords: ["online store website cost", "ecommerce website cost", "how much does an online store cost", "shopify website cost"],
    sections: [
      {
        h: "The short answer",
        p: [
          "A small online store costs from a few hundred dollars a year if you set it up yourself on a platform such as Shopify, to several thousand if someone builds it for you. Published guides for 2026 commonly put small-business stores between $1,000 and $25,000, depending on how much is custom.",
          "The build is only part of it. Every store also pays a card fee on each sale, and most pay a monthly platform fee. Work out all three before you choose.",
        ],
      },
      {
        h: "The three costs every store has",
        list: [
          "Setup: design, product pages, payments, shipping and tax settings",
          "Monthly: the platform or hosting, plus any paid apps",
          "Per sale: the card processing fee, usually a percentage plus 30 cents",
        ],
        p: ["Setup gets the attention because it's the biggest single number. For a store that sells steadily, the per-sale fees can overtake it within the first year."],
      },
      {
        h: "What Shopify costs",
        p: [
          "Shopify is the usual starting point for small shops, so it's a useful yardstick. These are its published US prices, checked in December 2026.",
        ],
        list: [
          "Basic: $39 a month, or $29 a month paid yearly. Online card rate 2.9% + 30¢",
          "Grow: $105 a month, or $79 a month paid yearly. Online card rate 2.7% + 30¢",
          "Advanced: $399 a month, or $299 a month paid yearly. Online card rate 2.5% + 30¢",
          "Apps and premium themes cost extra, so check the price of any app you'd depend on",
        ],
      },
      {
        h: "What a custom-built store costs",
        p: [
          "A custom store has no platform subscription, but you pay more to build it and you still pay for hosting and card processing. Stripe's standard US rate for online cards is 2.9% + 30¢, the same as Shopify Basic.",
          "For having a store built, published figures vary widely. BigCommerce puts ready-made themes with little customization at about $1,000 to $5,000, and small to mid-sized businesses with custom design and integrations at $5,000 to $25,000. DesignRush lists agency builds from about $1,000 to $20,000 for a standard store.",
        ],
      },
      {
        h: "A worked example: the first year",
        p: [
          "Say you sell 40 orders a month at $50 each. That's $2,000 a month in sales.",
          "On Shopify Basic paid yearly, the plan is $348 a year. The card fee on a $50 order is $1.45 plus 30 cents, so $1.75. Across 480 orders that's $840. Your running cost is about $1,188 for the year, before apps, your domain and setup.",
          "The card fees cost more than twice as much as the plan. That's why it's worth pricing your products with fees in mind from the start.",
        ],
      },
      {
        h: "Ways to start for less",
        p: ["You don't need a full store to start selling. If you have a handful of products or make things to order, begin with something simpler and upgrade once sales justify it."],
        list: [
          "A simple website with product photos, prices and an order-by-message button",
          "Payment links, so customers can pay by card without a full checkout",
          "A small first range: ten well-photographed products sell better than a hundred poor listings",
          "One shipping rule, such as a flat rate, until you know your real costs",
        ],
      },
      {
        h: "What to ask before you pay anyone",
        list: [
          "Who owns the store account, domain and product data?",
          "Which monthly apps does the design depend on, and what do they cost?",
          "Are shipping, sales tax and order emails set up and tested?",
          "Can I add products and change prices myself?",
          "What does a small change cost after launch?",
        ],
        p: ["Get the answers in writing. A cheap build that relies on five paid apps isn't cheap."],
      },
      {
        h: "How WebWorry prices stores",
        p: [
          "We quote online stores individually, because ten products with flat-rate shipping and five hundred products with variants are different jobs. You get one fixed price in writing before any work starts.",
          "If you'd like to test the idea first, our $100 Starter site can show your products with an order-by-message button. You can add a full checkout when you're ready.",
        ],
      },
    ],
    relatedServices: ["ecommerce-development", "website-design"],
    relatedPosts: ["how-much-does-a-website-cost", "wix-vs-hiring-a-web-designer"],
    sources: [
      { name: "Shopify: Pricing", url: "https://www.shopify.com/pricing" },
      { name: "Stripe: Payments pricing", url: "https://stripe.com/payments/pricing" },
      { name: "BigCommerce: Ecommerce website cost", url: "https://www.bigcommerce.com/articles/ecommerce/ecommerce-cost/" },
      { name: "DesignRush: Cost of an ecommerce website", url: "https://www.designrush.com/agency/ecommerce/trends/cost-of-an-ecommerce-website" },
    ],
  },
  {
    slug: "website-accessibility-ada-small-business",
    title: "Website Accessibility and the ADA: A Plain-English Guide for Small Businesses",
    metaTitle: "Website Accessibility & the ADA for Small Businesses",
    description:
      "What the ADA means for your business website, the barriers to fix first, and a 15-minute check you can do yourself with a keyboard and a phone.",
    date: "2026-12-22",
    readMinutes: 6,
    tag: "Accessibility",
    keywords: ["ada website compliance small business", "website accessibility", "is my website ada compliant", "wcag small business"],
    sections: [
      {
        h: "The short answer",
        p: [
          "The US Department of Justice says the Americans with Disabilities Act applies to what businesses open to the public offer online. That includes shops, restaurants, hotels, medical offices and similar places. There is no detailed technical rulebook for private businesses, but the Department points to the Web Content Accessibility Guidelines (WCAG) as helpful guidance.",
          "In practice, people should be able to use your website with a screen reader, a keyboard or enlarged text. Most of the common problems are simple to fix. This guide is general information, not legal advice.",
        ],
      },
      {
        h: "Why it's worth doing anyway",
        p: [
          "Accessible sites are easier for everyone. Strong contrast helps someone reading in sunlight. Clear labels help someone filling in a form in a hurry. Captions help someone watching without sound.",
          "It also overlaps with SEO. Proper headings, descriptive links and image descriptions help Google understand a page as well as people.",
        ],
      },
      {
        h: "The barriers to fix first",
        p: ["These are the problems the Department of Justice names in its web guidance. They're also the ones we see most often on small business sites."],
        list: [
          "Poor color contrast: pale gray text on white is the classic example",
          "Color used alone to give information, such as marking required fields only in red",
          "Images with no text description (alt text)",
          "Videos without captions",
          "Forms with no labels, unclear instructions or no error messages",
          "Menus and buttons that only work with a mouse",
        ],
      },
      {
        h: "A 15-minute check you can do yourself",
        p: ["You don't need special software to find the biggest problems. Open your website and try this."],
        list: [
          "Put the mouse aside and press Tab. Can you reach every link, menu and form field, and see where you are?",
          "Zoom your browser to 200%. Does the text still fit, without overlapping?",
          "Open the site on your phone outdoors. Can you read everything?",
          "Send your contact form empty. Does it say what's missing, in words?",
          "Turn on your phone's screen reader (VoiceOver on iPhone, TalkBack on Android) and listen to your home page. Do the images and buttons make sense?",
        ],
      },
      {
        h: "What about automated tools and widgets?",
        p: [
          "Automated checkers are a good first pass, because they catch missing labels and low contrast in seconds. They can't tell you whether a description makes sense or whether a booking form is usable. The Department of Justice advises pairing them with manual checks, and notes that a clean report doesn't guarantee an accessible site.",
          "The same caution applies to add-on widgets that promise instant compliance. Fixing the page itself is more reliable than covering it with a toolbar.",
        ],
      },
      {
        h: "Simple habits that keep a site accessible",
        list: [
          "Describe each photo in one plain sentence when you upload it",
          "Write links that make sense alone: \"See our lunch menu\" rather than \"Click here\"",
          "Put menus and price lists on the page as text, not as a photo or scanned PDF",
          "Use real headings in order, not just bigger bold text",
          "Tell people how to report a problem, with a phone number and email they can use",
        ],
        p: ["Most accessibility problems creep back in when content changes, so these habits matter as much as the original build."],
      },
      {
        h: "When to get expert help",
        p: [
          "If you've received a complaint or legal letter, speak to a lawyer first. If you take payments, bookings or medical information online, consider a manual audit by an accessibility specialist, because those are the pages where a barrier does the most harm.",
          "For a simple business site, a careful build and the checks above cover the basics. You can also run your site through our free website checker, which looks at mobile and accessibility basics along with speed and SEO.",
        ],
      },
    ],
    relatedServices: ["website-redesign", "website-design"],
    relatedPosts: ["website-launch-checklist", "do-small-businesses-need-a-website"],
    sources: [
      { name: "US Department of Justice: Guidance on Web Accessibility and the ADA", url: "https://www.ada.gov/resources/web-guidance/" },
    ],
  },
];
