/** Unique, theme-specific copy for each /designs/[slug] page: why the layout works, conversion tips and an extra FAQ. */
export type DesignGuide = {
  why: string[];
  tips: string[];
  faq: { q: string; a: string };
};

export const designGuides: Record<string, DesignGuide> = {
  savor: {
    why: [
      "People choose restaurants with their eyes and their stomach. Savor opens on a full-screen, moody food photo with the headline laid over it, so the first thing a hungry visitor feels is appetite, not navigation.",
      "The dark palette and elegant serif type suit evening dining, wine bars and chef-led kitchens, and the layout keeps the two things guests want most, the menu and a reservation button, one tap away on a phone.",
    ],
    tips: [
      "Put the reservation button in the header and repeat it after the menu, because most guests decide while reading dishes.",
      "Use real photos of your own plates and dining room; guests notice stock food instantly.",
      "Keep the menu as real text, not a PDF, so Google can read it and guests can read it on a phone.",
      "Show opening hours and your address in the footer of every page.",
    ],
    faq: {
      q: "Can Savor show my full menu and take reservations?",
      a: "Yes. The menu is built as readable text (great for Google and phones), and the reservation button can link to OpenTable, Resy, a booking form or WhatsApp. Online ordering can be added as an extra.",
    },
  },
  "luxe-cuts": {
    why: [
      "Hair and beauty clients buy a feeling as much as a service. Luxe Cuts uses black, gold and a refined serif to signal premium quality, with a hero photo that puts the result, beautiful hair, front and center.",
      "Below the fold, a feature strip answers the questions that make people book (products, expertise, ingredients, punctuality) and price-led service cards remove the biggest hesitation: \"how much will this cost?\"",
    ],
    tips: [
      "Show \"from\" prices on every service; it increases bookings rather than scaring people off.",
      "Link the Book button straight to your booking tool so clients can choose a time in seconds.",
      "Add before-and-after photos and real stylist profiles; trust in the person drives repeat visits.",
      "Embed or link your Instagram, since most salon clients discover you there first.",
    ],
    faq: {
      q: "Does Luxe Cuts work with my booking app?",
      a: "Yes. The booking buttons can link to Fresha, Vagaro, Booksy, Square Appointments, Calendly or WhatsApp. Embedding a booking widget on a page is available as an extra.",
    },
  },
  "fixit-pro": {
    why: [
      "When a pipe bursts or the power cuts out, people don't browse; they call the first business that looks trustworthy. FixIt Pro is built for that moment: a phone number in the top bar, a call button in the hero and trust badges (licensed, insured, guaranteed) right beside the headline.",
      "A \"book in 60 seconds\" bar catches visitors who'd rather not call, and a stats row and reviews build confidence for bigger planned jobs like bathrooms and kitchens.",
    ],
    tips: [
      "Make your phone number a tap-to-call link everywhere it appears.",
      "List your service area by town name so local searches can find you.",
      "Show your license and insurance details, and any genuine guarantees you offer.",
      "Add real job photos with a one-line description of the problem you solved.",
    ],
    faq: {
      q: "Can FixIt Pro handle emergency calls and quote requests?",
      a: "Yes. It includes tap-to-call buttons, an optional 24/7 banner and a short quote form. Quote requests can be sent to your email or WhatsApp so you can reply fast.",
    },
  },
  "haven-realty": {
    why: [
      "Home buyers start by looking, so Haven leads with a large, cinematic property photo and a search bar for location, type and price. It's the same pattern buyers know from big portals, which makes your boutique agency feel just as easy to use.",
      "Generous white space, a classic serif and soft neutrals suggest calm, premium service, while sections for valuations and testimonials speak to sellers, the other half of your business.",
    ],
    tips: [
      "Use your best professional listing photo for the hero; photography sells homes and agents.",
      "Add a \"free valuation\" call to action for sellers on every page.",
      "Create neighborhood guides; they attract local search traffic and show your expertise.",
      "Show real sold results and client stories, with permission.",
    ],
    faq: {
      q: "Can Haven show my property listings?",
      a: "Yes. Listings can be added as pages we manage for you, or connected to an IDX/MLS feed or listing tool as a custom feature. We'll quote the option that fits your brokerage.",
    },
  },
  "pulse-fitness": {
    why: [
      "Gyms sell energy and commitment. Pulse uses bold, condensed type, a high-contrast lime accent and an action photo to feel loud and motivating the moment the page loads.",
      "A scrolling banner of class names, a strip of member benefits and clear membership cards move visitors from \"maybe\" to \"free trial\" quickly, which is the single action most gyms want.",
    ],
    tips: [
      "Lead with one clear offer, such as a free first class or week pass.",
      "Publish your class timetable as real text so people can check it on their phone.",
      "Introduce your coaches with photos and specialities.",
      "Show genuine member transformations and reviews, with their permission.",
    ],
    faq: {
      q: "Can Pulse show my class schedule and membership prices?",
      a: "Yes. The timetable and membership cards are built in. Online sign-ups and payments can link to your gym software (such as Mindbody or Glofox) or be added as a custom feature.",
    },
  },
  carewell: {
    why: [
      "Patients choosing a dentist or clinic want to feel safe before anything else. CareWell uses soft, clean colors, a friendly split hero and clear trust markers (insurance accepted, five-star care, online booking) to calm nerves straight away.",
      "A top bar with phone and same-day emergency messaging, plus a quick appointment request, makes it easy to act whether the visitor is in pain today or planning a check-up.",
    ],
    tips: [
      "List the insurance plans you accept; it's one of the first things patients look for.",
      "Explain treatments in plain language, with what to expect and rough prices if you can.",
      "Introduce your dentists or clinicians with photos and qualifications.",
      "Keep any patient testimonials genuine and compliant with your professional rules.",
    ],
    faq: {
      q: "Is CareWell suitable for medical and dental practices?",
      a: "Yes. It's designed for dentists, clinics and therapists. Appointment requests can go to email or your practice software. We don't store medical records on the website, and we keep forms to the minimum details you need.",
    },
  },
  "lens-and-light": {
    why: [
      "A photographer's website should get out of the way of the photos. Lens & Light uses an editorial layout, with big imagery, a modern grotesque typeface and lots of space, so your portfolio looks like a magazine spread.",
      "Clear packages, a short story about you and an easy inquiry form turn admiration into bookings, which a portfolio on its own often fails to do.",
    ],
    tips: [
      "Show 15 to 30 of your very best images, not everything you've ever shot.",
      "Group work by type (weddings, portraits, brands) so visitors find what they need.",
      "Publish starting prices or package ranges to filter inquiries.",
      "Ask for date and location in your inquiry form so you can reply with availability.",
    ],
    faq: {
      q: "Will Lens & Light slow down with lots of photos?",
      a: "No. Images are automatically resized and served in modern formats like WebP and AVIF, and they load as visitors scroll, so galleries stay fast even on phones.",
    },
  },
  shoply: {
    why: [
      "Online shoppers need to trust a store before they pay. Bloom puts the reassurances that matter (free shipping threshold, easy returns, secure checkout) in a top bar on every page, and pairs them with soft, aspirational product photography.",
      "An elegant serif and warm palette suit beauty, skincare and lifestyle brands, while product cards with clear prices keep the path from browsing to buying short.",
    ],
    tips: [
      "Use consistent product photos on a clean background, plus lifestyle shots.",
      "State shipping costs and return rules clearly before checkout.",
      "Write product descriptions that answer real questions: ingredients, size, how to use.",
      "Show genuine verified reviews on product pages.",
    ],
    faq: {
      q: "Can Bloom be a real online store with payments?",
      a: "Yes, as an e-commerce upgrade. We can connect Shopify, Stripe or another checkout, add product pages and set up shipping. The Starter package can also show products with an inquire or order-by-message button.",
    },
  },
  launchpad: {
    why: [
      "Startups have seconds to explain what they do. LaunchPad centers a bold one-line promise, a short subheading and a single sign-up button, the classic layout of successful product launches.",
      "Feature cards, social proof and a crisp grotesque typeface make an early-stage product feel polished and trustworthy to users and investors alike.",
    ],
    tips: [
      "Describe the outcome for the user, not the technology.",
      "Use one primary call to action: join the waitlist, start free or book a demo.",
      "Add a short product screenshot or demo video as soon as you have one.",
      "Collect emails from day one, even before launch.",
    ],
    faq: {
      q: "Can LaunchPad collect waitlist sign-ups?",
      a: "Yes. The sign-up form can send emails to you or connect to tools like Mailchimp, ConvertKit or a spreadsheet, so you can start building an audience before launch.",
    },
  },
  brightside: {
    why: [
      "Clients hire lawyers, accountants and consultants they trust, so Brightside is calm, structured and confident: a classic serif, a muted palette and a split hero that pairs a clear promise with a professional photo.",
      "Trust badges, a free-consultation offer and plainly explained services help visitors understand what you do and feel safe taking the first step.",
    ],
    tips: [
      "Explain each service in plain English, with who it's for and what happens next.",
      "Offer a free or fixed-fee first consultation as the main call to action.",
      "Show real team bios with qualifications and photos.",
      "Publish helpful articles that answer common client questions.",
    ],
    faq: {
      q: "Is Brightside suitable for law firms and accountants?",
      a: "Yes. It's built for professional services, with practice-area pages, team profiles and a consultation request form. We'll help keep wording appropriate for your profession's advertising rules.",
    },
  },
  greenleaf: {
    why: [
      "Landscaping is visual work, so Greenleaf lets your gardens do the selling: lush full-width photography, natural greens and a friendly serif that feels both premium and approachable.",
      "A top bar with phone and free on-site quotes, eco-friendly and insured badges and a project gallery help homeowners imagine the result and ask for a quote.",
    ],
    tips: [
      "Show before-and-after photos of real projects; they're your strongest sales tool.",
      "Name the towns and neighborhoods you serve.",
      "Separate one-off projects (design, patios) from ongoing services (lawn care plans).",
      "Make \"free on-site quote\" the main call to action.",
    ],
    faq: {
      q: "Can Greenleaf show a project gallery?",
      a: "Yes. The gallery is built in and fast-loading. You can send us photos any time and we'll add them, or we can set it up so you can add new projects yourself.",
    },
  },
  "studio-nine": {
    why: [
      "Creative agencies need a site that proves they're creative. Studio Nine uses huge condensed type, a bright yellow accent and a moving banner to make a bold first impression that feels confident and current.",
      "Selected work, a clear list of services and a strong closing call to action turn that impression into briefs.",
    ],
    tips: [
      "Show three to six strong case studies with the problem, idea and result.",
      "Say clearly what you do and who for; bold design still needs clear words.",
      "Feature real client logos only with permission.",
      "Make starting a project easy: a short brief form or a call booking link.",
    ],
    faq: {
      q: "Can Studio Nine show case studies?",
      a: "Yes. Each project can have its own case-study page with images, the challenge, your approach and results, which is great for both clients and search engines.",
    },
  },
};
