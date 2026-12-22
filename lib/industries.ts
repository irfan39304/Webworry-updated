import { runningCostsText } from "@/lib/runningCosts";
import type { IconName } from "@/components/Icon";

export type Industry = {
  slug: string;
  name: string;
  short: string;
  icon: IconName;
  metaTitle: string;
  metaDescription: string;
  /** H1. Leads with the phrase people actually search for. */
  headline: string;
  /** Part of the headline to highlight. Must appear in `headline`. */
  hl: string;
  intro: string;
  /** Quick-answer question and answer near the top of the page. */
  costQ: string;
  costA: string;
  painsTitle: string;
  pains: { title: string; text: string }[];
  mustTitle: string;
  mustHaves: { t: string; d: string }[];
  features: string[];
  faqs: { q: string; a: string }[];
  keywords: string[];
};

const PRICE_LINE = `Our Starter site is $100 for up to 5 pages, Business is $249 for up to 12 and Growth is $499 for up to 30. Domain and hosting are separate: ${runningCostsText}.`;

export const industries: Industry[] = [
  {
    slug: "restaurants",
    name: "Restaurants, Cafés & Fast Food",
    short: "Menus, maps and booking buttons that fill tables.",
    icon: "utensils",
    metaTitle: "Restaurant Website Design from $100: Menus, Maps & Booking",
    metaDescription:
      "Restaurant website design from $100. A real mobile menu (not a PDF), opening hours, Google Maps and one-tap booking, built in about a week. See what's included.",
    headline: "Restaurant website design that gets people to your tables",
    hl: "Restaurant website design",
    intro:
      "Most people pick where to eat on their phone, standing on the sidewalk. They want three things: the menu, the hours and how to get there. We build restaurant and café websites that answer all three in seconds, then make booking a table one tap away.",
    costQ: "How much does a restaurant website cost?",
    costA:
      `Freelancers usually charge $1,500 to $4,000 for a restaurant site, agencies quote $3,000 to $10,000 or more, and restaurant platforms often charge $199 a month or more. ${PRICE_LINE} Online ordering is quoted separately.`,
    painsTitle: "Where restaurants lose customers online",
    pains: [
      { title: "The menu is a PDF", text: "On a phone, a PDF means pinching, zooming and waiting. Google can't read it well either, so you miss searches like \"vegan brunch near me\"." },
      { title: "Hours are out of date", text: "Nothing loses a regular faster than turning up to a locked door. Your hours should live in one place you can update in a minute." },
      { title: "Instagram only", text: "Instagram is great for photos, but people searching Google or Maps for \"pizza near me\" will never see your grid." },
    ],
    mustTitle: "What a good restaurant website needs",
    mustHaves: [
      { t: "A real text menu", d: "Typed out, with prices and dietary notes. It loads instantly, people can search it, and Google can match it to what people search for." },
      { t: "Hours, address and parking above the fold", d: "The questions your staff answer on the phone every day belong at the top of the page." },
      { t: "One booking route", d: "Your booking tool, a WhatsApp button or a phone number. Pick one and make it big. Too many options means fewer bookings." },
      { t: "Photos of your actual food", d: "Phone photos taken in good daylight beat stock images every time. Diners can tell the difference." },
      { t: "Matches your Google Business Profile", d: "Same name, address, phone and hours on both. That consistency helps you show up in the map pack." },
    ],
    features: [
      "Mobile menu page you can update",
      "Google Maps, hours and parking info",
      "Tap-to-call and WhatsApp booking",
      "Food and interior photo gallery",
      "Local SEO set up for \"near me\" searches",
      "Links to your reviews and social pages",
    ],
    faqs: [
      { q: "How much does a restaurant website cost?", a: "With us, $100 for up to 5 pages (such as home, menu, about, gallery and contact) or $249 if you want separate pages for events, catering or private dining. Domain and hosting are extra. Online ordering is quoted on its own." },
      { q: "Can you put my menu online instead of a PDF?", a: "Yes, and we recommend it. We type your menu into a proper web page with sections and prices. It's faster for customers and Google can read it." },
      { q: "Can customers book a table on the website?", a: "We can link a button to the booking tool you already use (OpenTable, Resy, SevenRooms and others) or to WhatsApp or a phone call. A custom booking system is quoted separately." },
      { q: "Can I change my menu or hours myself?", a: "Small changes like prices and hours are easy to send to us, and the Business and Growth packages can include simple editing. Tell us how often your menu changes and we'll suggest the best setup." },
      { q: "We have several branches. Can you build one website for all of them?", a: "Yes. Each branch gets its own page with its address, hours, phone number and map, so people find the one nearest to them. Tell us how many branches you have and we'll put one fixed price in your quote." },
      { q: "How long does it take to build?", a: "Usually 5 to 7 days after we have your menu, photos and logo." },
    ],
    keywords: ["restaurant website design", "cafe website design", "restaurant website cost", "restaurant website with menu"],
  },
  {
    slug: "startups",
    name: "Startups & Landing Pages",
    short: "Launch fast with a page that converts.",
    icon: "idea",
    metaTitle: "Startup Website & Landing Page Design from $100",
    metaDescription:
      "Startup website and landing page design from $100. A sharp one-pager with a clear pitch and waitlist form, live in days, so you can test the idea before spending big.",
    headline: "Startup landing pages you can launch this week",
    hl: "Startup landing pages",
    intro:
      "Early on, you need to know if anyone wants the thing, not a twelve-page website. We build fast, clear startup landing pages with one message and one sign-up form, so you can start collecting emails and talking to users in days.",
    costQ: "How much does a startup landing page cost?",
    costA:
      `Freelancers typically charge $1,000 to $3,000 for a custom small business website, and agencies often start around $5,000. ${PRICE_LINE}`,
    painsTitle: "Common startup website mistakes",
    pains: [
      { title: "Explaining everything at once", text: "Visitors give you a few seconds. One problem, one promise, one button." },
      { title: "Waiting for the perfect site", text: "Every week without a page is a week without sign-ups or feedback." },
      { title: "Burning runway on design", text: "Spend money on the product. A clean $100 page is enough to test demand." },
    ],
    mustTitle: "What a good startup landing page needs",
    mustHaves: [
      { t: "A headline a stranger understands", d: "Who it's for and what it does, in one line. Test it on a friend outside tech." },
      { t: "One call to action", d: "Join the waitlist, book a demo or start a trial. Pick one." },
      { t: "Proof, even early", d: "A founder story, a pilot customer, a short demo video. Something real." },
      { t: "Analytics from day one", d: "So you know which message and which channel actually bring sign-ups." },
      { t: "Room to grow", d: "Built so pricing, docs and a blog can be added later without starting over." },
    ],
    features: [
      "Single-page launch site",
      "Waitlist or lead-capture form",
      "Clear headline and benefits layout",
      "Fast, SEO-friendly build",
      "Easy to grow into a full site",
      "Social sharing preview images",
    ],
    faqs: [
      { q: "How much does a startup landing page cost?", a: "$100 for a landing page or up to 5 pages. If you also need pricing, docs or a blog, the $249 and $499 packages cover more pages." },
      { q: "Can it grow into a full website later?", a: "Yes. We build on the same modern stack as larger sites, so adding pages later doesn't mean starting again." },
      { q: "Can you connect my email or CRM tool?", a: "Usually, yes. Mailchimp, ConvertKit, HubSpot and most form tools connect easily. We confirm it in your quote." },
      { q: "How fast can it go live?", a: "Often within a week of getting your copy and logo. Tell us your launch date." },
    ],
    keywords: ["startup website design", "startup landing page", "landing page design", "MVP website"],
  },
  {
    slug: "clinics",
    name: "Clinics, Dentists & Hospitals",
    short: "Build patient trust before the first appointment.",
    icon: "stethoscope",
    metaTitle: "Dental & Medical Clinic Website Design from $100",
    metaDescription:
      "Dental and medical clinic website design from $100. Clear services, doctor profiles, insurance info and an appointment request form patients actually use.",
    headline: "Dental and clinic website design that puts new patients at ease",
    hl: "Dental and clinic website design",
    intro:
      "Choosing a dentist or doctor is personal, and a lot of new patients are anxious. Before they call, they want to know who you are, what you treat, whether you take their insurance and how to book. We build calm, clear clinic websites that answer all of that.",
    costQ: "How much does a dental or clinic website cost?",
    costA:
      `Freelancers typically charge $1,000 to $3,000 for a custom small business website, and agencies often start around $5,000. Specialist medical marketing agencies often add monthly fees on top. ${PRICE_LINE} Patient portals and online booking integrations are quoted separately.`,
    painsTitle: "What stops new patients from booking",
    pains: [
      { title: "\"Do they take my insurance?\"", text: "If the answer isn't on the site, many people just pick a clinic where it is." },
      { title: "Faceless practices", text: "Patients want to see who will treat them. A name and photo calms nerves before the first visit." },
      { title: "Phones ringing all day", text: "Hours, directions and \"are you accepting new patients?\" can all be answered online." },
    ],
    mustTitle: "What a good clinic website needs",
    mustHaves: [
      { t: "Insurance and payment info", d: "Which plans you accept, and payment options for people without cover." },
      { t: "A page per main treatment", d: "Cleanings, implants, Invisalign, physio. Each one helps you appear when people search for that treatment." },
      { t: "Doctor and team profiles", d: "Photo, qualifications and a few friendly lines." },
      { t: "New-patient information", d: "What to bring, what the first visit is like, and a simple request form." },
      { t: "Accessible, easy-to-read design", d: "Large text, good contrast, and nothing flashing. Your patients range from 8 to 80." },
    ],
    features: [
      "Treatment and service pages",
      "Doctor and team profiles",
      "Appointment request form",
      "Insurance, hours, map and directions",
      "Accessible, easy-to-read design",
      "Fast, simple mobile pages",
    ],
    faqs: [
      { q: "Do you build websites for hospitals?", a: "Yes. Hospitals usually need a page for each department and doctor, so we price them as a larger or custom project. Send us a list of your departments and we'll reply with a page plan and one fixed price." },
      { q: "How much does a dental website cost?", a: "$100 for up to 5 pages, $249 or $499 if you want a page for each treatment. Domain and hosting are extra. Online booking and patient portals are quoted separately." },
      { q: "Does the website store patient information?", a: "No. Our standard forms send a short request to your email and are not a patient records system, so don't ask for medical details in them. If you need HIPAA-compliant forms or a patient portal, we'll scope that with a suitable provider." },
      { q: "Can you link my online booking system?", a: "Yes. We can link buttons to tools like NexHealth, Zocdoc or your practice software's booking page." },
      { q: "Who writes the medical content?", a: "We structure and edit it, but clinical claims must come from or be approved by you as the qualified professional." },
    ],
    keywords: ["dental website design", "dentist website", "medical clinic website design", "doctor website cost"],
  },
  {
    slug: "professional-services",
    name: "Lawyers, Accountants & Consultants",
    short: "Credibility-first websites that win consultations.",
    icon: "briefcase",
    metaTitle: "Law Firm, Accountant & Consultant Website Design from $100",
    metaDescription:
      "Professional website design for law firms, accountants, consultants and coaches from $100. Clear practice-area pages, credentials and a simple consultation form.",
    headline: "Law firm and accountant websites that win consultations",
    hl: "Law firm and accountant websites",
    intro:
      "People hiring a lawyer, accountant or consultant are often stressed and comparing three or four names. The one who explains things most clearly usually gets the call. We build professional services websites that make your expertise easy to understand and easy to act on.",
    costQ: "How much does a law firm or accountant website cost?",
    costA:
      `Freelancers typically charge $1,000 to $3,000 for a custom small business website, and agencies often start around $5,000. ${PRICE_LINE}`,
    painsTitle: "Why good firms lose clients to less experienced ones",
    pains: [
      { title: "Jargon everywhere", text: "Clients don't know what \"fiduciary\" or \"S-corp election\" means. Explain things in their words and they'll trust you." },
      { title: "One page for everything", text: "\"Family law, estates, business\" on one page ranks for none of them. Each service needs its own page." },
      { title: "No clear next step", text: "Make the free consultation, call or form obvious on every page." },
    ],
    mustTitle: "What a good professional services website needs",
    mustHaves: [
      { t: "One page per practice area", d: "Each explaining who it's for, how you help and what happens next." },
      { t: "Credentials, in context", d: "Bar admissions, CPA license, years in practice and memberships, near your name." },
      { t: "Answers to common questions", d: "Short articles or FAQs on what clients ask you every week. They build trust and get found on Google." },
      { t: "A low-pressure first step", d: "A free 15-minute call or a short intake form." },
      { t: "Correct disclaimers", d: "Whatever your profession's rules require. You supply the wording and we place it properly." },
    ],
    features: [
      "Practice-area or service pages",
      "Team profiles and credentials",
      "Consultation booking form",
      "Articles and FAQ section",
      "Clean, professional layout",
      "Local and service SEO structure",
    ],
    faqs: [
      { q: "How much does a law firm website cost?", a: "$100 for up to 5 pages, $249 or $499 if you want a page for each practice area plus articles. Domain and hosting are extra." },
      { q: "Can the site include articles or a blog?", a: "Yes. Business and Growth have room for it, and it's one of the best ways for firms to get found for specific questions." },
      { q: "Do you write the legal or financial content?", a: "We structure and edit it for clarity, but anything regulated must be written or approved by you." },
      { q: "Does this suit coaches and consultants too?", a: "Yes. Any business that sells expertise works the same way: explain clearly, show credentials, offer an easy first call." },
    ],
    keywords: ["law firm website design", "accountant website design", "consultant website", "lawyer website cost"],
  },
  {
    slug: "online-stores",
    name: "Online Stores & E-commerce",
    short: "Product pages and smooth checkout.",
    icon: "shopping",
    metaTitle: "Small Business E-commerce Website Design & Online Stores",
    metaDescription:
      "E-commerce website design for small businesses. Clear product pages, quick mobile checkout and SEO basics, on Shopify or a custom build. Get a fixed quote.",
    headline: "E-commerce website design for small shops ready to sell online",
    hl: "E-commerce website design",
    intro:
      "Selling online comes down to three things: photos that show the product properly, pages that answer questions before people have to ask, and a checkout that works on a phone. We design small online stores around those three.",
    costQ: "How much does a small e-commerce website cost?",
    costA:
      "Agencies often start around $5,000 for a custom store, and store platforms add monthly and payment fees. Our $100 Starter covers information pages only, so online stores get a fixed quote based on how many products you sell and what you need.",
    painsTitle: "Why visitors leave without buying",
    pains: [
      { title: "Not enough product detail", text: "Size, material, delivery time. If people can't find it, they won't risk buying." },
      { title: "Checkout on a phone is painful", text: "Tiny buttons and long forms lose sales at the very last step." },
      { title: "Relying on marketplaces", text: "Marketplaces take a fee on every sale and keep the customer. Your own store keeps both." },
    ],
    mustTitle: "What a good small online store needs",
    mustHaves: [
      { t: "Several photos per product", d: "Close-ups, in use and to scale. They do the job a shop assistant would." },
      { t: "Delivery and returns up front", d: "Costs and times shown on the product page, not hidden in the footer." },
      { t: "A short mobile checkout", d: "Wallet payments like Apple Pay and Google Pay and as few fields as possible." },
      { t: "Product descriptions written for people", d: "What it is, who it's for and why it's better. Not just the maker's spec sheet." },
      { t: "Reviews and a real contact", d: "A small brand earns trust with a face, an email and real customer reviews." },
    ],
    features: [
      "Product and category pages designed for phones",
      "Short, simple checkout",
      "Product pages set up for Google",
      "Payment and platform setup as quoted",
      "Delivery, returns and contact pages",
      "Fast, optimized product images",
    ],
    faqs: [
      { q: "Is an online store included in the $100 package?", a: "No. The $100 Starter is for up to 5 information pages. Stores get a fixed quote based on product count, payments and features, so you know the full price before we start." },
      { q: "Do you build on Shopify?", a: "Often, yes. For most small shops Shopify or a similar hosted platform is the simplest choice. For unusual needs we can build something custom. We'll recommend one in your quote." },
      { q: "Can you add my products for me?", a: "Yes. Send a spreadsheet and photos and we'll set them up. Larger catalogs are priced into the quote." },
      { q: "What will I pay each month?", a: "Mainly your store platform plan and payment processing fees. We list the likely running costs in your quote." },
    ],
    keywords: ["ecommerce website design", "small business ecommerce website", "online store design", "ecommerce website cost"],
  },
  {
    slug: "salons",
    name: "Salons, Barbers & Spas",
    short: "Show your work, list your prices, get more bookings.",
    icon: "scissors",
    metaTitle: "Salon Website Design from $100 for Salons, Barbers & Spas",
    metaDescription:
      "Salon website design from $100. Show your best cuts and color work, list your prices and link straight to your booking app. Built for barbers, salons and spas.",
    headline: "Salon website design that keeps your chairs booked",
    hl: "Salon website design",
    intro:
      "New clients look at two things before they book: your work and your prices. We build salon, barbershop and spa websites that show both clearly, then send people straight to your booking app so they don't drift back to Instagram and forget about you.",
    costQ: "How much does a salon website cost?",
    costA:
      `Freelancers typically charge $1,000 to $3,000 for a custom small business website, and agencies often start around $5,000. ${PRICE_LINE} Linking your existing booking app is included.`,
    painsTitle: "Why good salons still miss bookings",
    pains: [
      { title: "\"How much is a balayage?\"", text: "If prices aren't online, you answer the same DM twenty times a week, and some people just don't ask." },
      { title: "Your best work is buried", text: "An Instagram grid mixes your best color job with memes and promos. A website shows your best work first." },
      { title: "Booking takes too many steps", text: "If someone has to message, wait and then pick a time, a lot of them won't. A booking link on every page fixes that." },
    ],
    mustTitle: "What a good salon website needs",
    mustHaves: [
      { t: "A price list, even a rough one", d: "\"From $45\" is enough. It filters out bargain hunters and reassures the clients you want." },
      { t: "A gallery sorted by service", d: "Cuts, color, nails, facials. People looking for blonde specialists want to see blondes." },
      { t: "Your booking app on every page", d: "Square, Fresha, Vagaro, Booksy, GlossGenius, whatever you use. One button in the same spot on every page." },
      { t: "The team, with names and faces", d: "Clients book a person, not a building. A short bio per stylist helps them pick." },
      { t: "Directions and parking", d: "Especially if you're upstairs, in a mall or tricky to find." },
    ],
    features: [
      "Gallery of your best work, sorted by service",
      "Clear services and price list",
      "Booking-app or WhatsApp button on every page",
      "Stylist and team profiles",
      "Hours, location and Google Maps",
      "Built for visitors coming from Instagram",
    ],
    faqs: [
      { q: "How much does a salon website cost?", a: "$100 for up to 5 pages (such as home, services and prices, team, gallery and booking), or $249 if you want a page for each service and stylist. Domain and hosting are extra." },
      { q: "Will it work with my booking app?", a: "Yes. We link your booking buttons to Square, Fresha, Vagaro, Booksy, GlossGenius or whatever you already use, so nothing changes for your front desk." },
      { q: "Can I show before-and-after photos?", a: "Yes, in a fast gallery. Just make sure your clients have agreed to their photos being used." },
      { q: "Do I need a website if I'm busy on Instagram?", a: "Instagram finds people who already follow you. A website gets you found on Google and Maps by people searching \"hair salon near me\", which Instagram can't do." },
      { q: "How long does it take?", a: "Usually 5 to 7 days once we have your photos, price list and logo." },
    ],
    keywords: ["salon website design", "barber shop website", "spa website design", "hair salon website cost"],
  },
  {
    slug: "home-services",
    name: "Plumbers, Electricians & Contractors",
    short: "Click-to-call websites that turn searches into jobs.",
    icon: "wrench",
    metaTitle: "Contractor & Plumber Website Design from $100",
    metaDescription:
      "Websites for plumbers, electricians, HVAC and contractors from $100. Big call button, service-area pages, quote form and local SEO basics so you get more calls.",
    headline: "Plumber and contractor websites that make the phone ring",
    hl: "Plumber and contractor websites",
    intro:
      "When a pipe bursts at 10pm, nobody reads your About page. They want to see that you cover their area, that you're licensed, and a phone number they can tap. We build websites for plumbers, electricians, HVAC techs and contractors around exactly that.",
    costQ: "How much does a plumber or contractor website cost?",
    costA:
      `A custom contractor website usually costs $1,500 to $4,500 upfront, and DIY builders made for trades run about $9 to $20 a month plus your evenings. ${PRICE_LINE}`,
    painsTitle: "Why trade businesses lose jobs online",
    pains: [
      { title: "The call button is hard to find", text: "On a phone, the number should be one thumb-tap away on every screen. Every second hunting for it is a call going to someone else." },
      { title: "No proof you're legit", text: "Homeowners worry about cowboys. License numbers, insurance, real job photos and reviews put them at ease." },
      { title: "Google doesn't know where you work", text: "If your site never mentions the towns you cover, you won't show up when people in those towns search." },
    ],
    mustTitle: "What a good contractor website needs",
    mustHaves: [
      { t: "A sticky call button on mobile", d: "It stays on screen as people scroll. Most of your calls will come from it." },
      { t: "Service-area content", d: "A line or a page for each town or neighborhood you cover, in plain words. That's how local searches find you." },
      { t: "License, insurance and guarantees", d: "Show your license number and what you guarantee. It's the strongest trust signal a trade business has." },
      { t: "Real job photos", d: "Before and after, your van, your team. Stock photos of smiling plumbers fool nobody." },
      { t: "A short quote form", d: "Job type, ZIP code, how urgent, a photo. Enough to quote, short enough that people actually finish it." },
    ],
    features: [
      "Sticky tap-to-call button on mobile",
      "Quote request form with photo upload",
      "Services and service-area pages",
      "Licenses, insurance and job photo gallery",
      "Local SEO basics for your towns",
      "WhatsApp inquiry button",
    ],
    faqs: [
      { q: "How much does a plumber website cost?", a: "$100 for up to 5 pages (such as home, services, about, reviews and contact), $249 if you want separate pages for each service and area you cover. Domain and hosting are extra." },
      { q: "Will my website help me show up on Google Maps?", a: "It helps. We add your services, towns, phone and address in a way Google understands, which supports your Google Business Profile. Reviews and your profile matter a lot for the map results too." },
      { q: "Can you make pages for each town I cover?", a: "Yes. Business and Growth packages have room for service-area pages, and we write each one around that area so they aren't copies of each other." },
      { q: "Can I show my license and insurance?", a: "Yes, and you should. We put them near the top where nervous homeowners will see them." },
      { q: "Does it work for HVAC, roofers and cleaners too?", a: "Yes. Any business that goes to the customer's home works the same way: area, trust, phone number." },
    ],
    keywords: ["plumber website design", "contractor website design", "electrician website", "hvac website design", "contractor website cost"],
  },
  {
    slug: "real-estate",
    name: "Real Estate Agents",
    short: "Showcase listings and capture serious buyer leads.",
    icon: "home",
    metaTitle: "Real Estate Website Design for Agents & Realtors from $100",
    metaDescription:
      "Real estate website design from $100 for agents and realtors. Featured listings, neighborhood pages and buyer and seller forms that bring you direct leads.",
    headline: "Real estate website design for agents who want their own leads",
    hl: "Real estate website design",
    intro:
      "Portals send leads to whoever pays most that month. Your own website builds your name, keeps the relationship with you and gives sellers a reason to pick you over the agent down the road. We build realtor websites that do exactly that.",
    costQ: "How much does a real estate agent website cost?",
    costA:
      `Agent website platforms charge a monthly subscription, and custom builds from agencies often start around $5,000. ${PRICE_LINE} MLS/IDX feeds are quoted separately.`,
    painsTitle: "Why agents need more than a portal profile",
    pains: [
      { title: "Portals own your leads", text: "On a portal you're one of many agents beside the listing. On your website you're the only one." },
      { title: "Sellers can't see your track record", text: "Sold homes, reviews and how you market a property are what win listings. They need a proper home." },
      { title: "Template sites all look alike", text: "Many brokerage sites look the same. A clean, personal site makes you memorable." },
    ],
    mustTitle: "What a good real estate website needs",
    mustHaves: [
      { t: "A seller page", d: "Explain how you price, market and sell a home. Listings come from sellers, so talk to them." },
      { t: "Neighborhood guides", d: "Short pages on the areas you know best: schools, prices, what it's like to live there. They rank well and show local knowledge." },
      { t: "Featured listings with big photos", d: "A few well-presented homes beat an endless grid." },
      { t: "Your face and story", d: "People hire agents they feel they know. A real photo and a few honest lines go a long way." },
      { t: "Two simple forms", d: "One for buyers, one for sellers, so you know who you're calling back." },
    ],
    features: [
      "Featured listings with large photos",
      "Agent profile and track record",
      "Separate buyer and seller inquiry forms",
      "Neighborhood and area pages",
      "Reviews and sold-property highlights",
      "Tap-to-call and WhatsApp buttons",
    ],
    faqs: [
      { q: "How much does a realtor website cost?", a: "$100 for up to 5 pages, $249 or $499 if you want neighborhood guides and more listing pages. No monthly platform fee from us. Domain and hosting are extra." },
      { q: "Can you connect MLS or IDX listings?", a: "Yes, as a custom add-on. It depends on your MLS and IDX provider, so we quote it after checking what you have access to. Starter sites show featured listings you send us." },
      { q: "Can I add new listings myself?", a: "On Business and Growth we can set up simple listing editing. Otherwise send us the details and we'll add them." },
      { q: "Will it work alongside my brokerage site?", a: "Yes. Many agents keep their brokerage profile and use their own site for their personal brand and direct leads. Check your brokerage's branding rules first." },
    ],
    keywords: ["real estate website design", "realtor website design", "real estate agent website", "realtor website cost"],
  },
  {
    slug: "gyms-fitness",
    name: "Gyms & Fitness Coaches",
    short: "Turn visitors into trial sessions and members.",
    icon: "dumbbell",
    metaTitle: "Gym Website Design from $100 for Gyms, Studios & Trainers",
    metaDescription:
      "Gym website design from $100 for gyms, studios and personal trainers. Class timetables, membership prices and a free-trial form that turns visitors into members.",
    headline: "Gym website design that turns visitors into members",
    hl: "Gym website design",
    intro:
      "Most people thinking about joining a gym are a little nervous. They want to know what it costs, when the classes are and whether they'll fit in. We build gym, studio and personal trainer websites that answer those questions and make the first visit feel easy.",
    costQ: "How much does a gym website cost?",
    costA:
      `Freelancers typically charge $1,000 to $3,000 for a custom small business website, and agencies often start around $5,000. ${PRICE_LINE}`,
    painsTitle: "Why people look at your gym but don't join",
    pains: [
      { title: "No prices online", text: "\"Contact us for pricing\" sounds expensive. Most people move on to a gym that tells them." },
      { title: "The timetable is a photo", text: "A blurry screenshot of a class schedule is hard to read and impossible to search." },
      { title: "No easy first step", text: "Committing to a membership is a big ask. A free class or trial week is a small one." },
    ],
    mustTitle: "What a good gym website needs",
    mustHaves: [
      { t: "Membership prices", d: "Even a starting price. It builds trust and saves your front desk a lot of calls." },
      { t: "A readable timetable", d: "Typed out by day, or linked to your booking software, so it's always current." },
      { t: "A free trial or intro offer", d: "One short form, front and center. This is where most new members start." },
      { t: "Real photos of your space and coaches", d: "People want to see the actual floor, the equipment and the people who'll train them." },
      { t: "Who it's for", d: "Beginners, strength, classes, over-50s. Tell people they belong here." },
    ],
    features: [
      "Class timetable and membership prices",
      "Free-trial or consultation form",
      "Coach and trainer profiles",
      "Facility and results gallery",
      "WhatsApp contact button",
      "Fast pages that work well on phones",
    ],
    faqs: [
      { q: "How much does a gym website cost?", a: "$100 for up to 5 pages, $249 if you want separate pages for classes, coaches and memberships. Domain and hosting are extra." },
      { q: "Can I show my class schedule?", a: "Yes. We can build a clear weekly timetable page, or link to Mindbody, Glofox, PushPress or whatever booking software you use." },
      { q: "Does this work for personal trainers?", a: "Yes. For a solo trainer we usually build a simple site with your story, packages, results and a consultation form." },
      { q: "Can I add a free-trial form?", a: "Yes. It's included and we design it to be short, so more people fill it in." },
    ],
    keywords: ["gym website design", "personal trainer website", "fitness studio website", "yoga studio website"],
  },
  {
    slug: "photographers",
    name: "Photographers & Creatives",
    short: "A portfolio that loads fast and wins bookings.",
    icon: "camera",
    metaTitle: "Photography Website Design & Portfolio Sites from $100",
    metaDescription:
      "Photography website design from $100. A fast portfolio that shows your style in full size, with packages, pricing and an inquiry form that books shoots.",
    headline: "Photography websites that load fast and book shoots",
    hl: "Photography websites",
    intro:
      "Your photos are the whole pitch, so they have to look sharp and appear instantly. We build photography and creative portfolio websites with big, fast galleries, clear packages and an inquiry form that turns \"love your work\" into a booked date.",
    costQ: "How much does a photography website cost?",
    costA:
      `Portfolio builders charge a monthly fee for as long as you use them. Freelancers typically charge $1,000 to $3,000 for a custom small business website, and agencies often start around $5,000. ${PRICE_LINE}`,
    painsTitle: "Why great photographers still lose bookings",
    pains: [
      { title: "Slow galleries", text: "Full-size images that aren't optimized take ages on a phone. Couples and clients leave before they see your best shot." },
      { title: "Too much work shown", text: "Two hundred photos say \"I couldn't choose\". Twenty great ones say \"hire me\"." },
      { title: "No idea what you cost", text: "Without at least a starting price, people assume you're out of budget and never ask." },
    ],
    mustTitle: "What a good photography website needs",
    mustHaves: [
      { t: "A tight, curated portfolio", d: "Grouped by the type of shoot you want more of: weddings, brands, portraits." },
      { t: "Images that are big and fast", d: "Modern formats, proper sizing and lazy loading. Sharp on a big screen, quick on a phone." },
      { t: "Packages with a starting price", d: "\"Weddings from $1,800\" brings you the right inquiries." },
      { t: "A real About page", d: "Clients hire you as much as your camera. Show who you are and how a shoot with you feels." },
      { t: "An inquiry form that asks the right questions", d: "Date, location, type of shoot. You reply faster and book more." },
    ],
    features: [
      "Full-width galleries that load fast",
      "Project and story pages",
      "Packages and pricing guide",
      "Booking and inquiry form",
      "About page about you and your style",
      "Links to Instagram and client reviews",
    ],
    faqs: [
      { q: "How much does a photography website cost?", a: "$100 for a portfolio of up to 5 pages, $249 if you want separate galleries for each kind of shoot. Domain and hosting are extra, and there's no monthly portfolio-platform fee from us." },
      { q: "Will my photos look sharp but still load fast?", a: "Yes. We resize and compress each image for the screen it's shown on and use modern formats, so quality stays high and pages stay quick." },
      { q: "Can I add new work later?", a: "Yes. Send it to us, or on Business and Growth we can set up simple gallery editing." },
      { q: "Is this only for photographers?", a: "No. It suits videographers, designers, illustrators, makeup artists and any creative whose work sells itself." },
    ],
    keywords: ["photography website design", "photographer website", "portfolio website design", "creative portfolio website"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
