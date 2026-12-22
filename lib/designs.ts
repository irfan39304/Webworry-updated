import type { IconName } from "@/components/Icon";

/**
 * Ready-made website themes. Each theme renders as a live, photo-led mini website (components/DesignPreview.tsx).
 * Photos: public/images/themes/<slug>/{hero,1,2,3}.webp — swap a file to change a theme's imagery.
 */
export type Design = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  industry: string; // slug of /websites-for/[slug]
  tagline: string;
  mood: string[];
  palette: { bg: string; ink: string; ac: string; ac2: string; soft: string; on?: string };
  /** headline typeface */
  font: "dmserif" | "cormorant" | "anton" | "grotesk" | "sans" | "playfair";
  /** hero composition */
  layout: "overlay" | "split" | "center" | "bold" | "editorial";
  icon: IconName;
  nav: string[];
  kicker: string;
  headline: string;
  sub: string;
  cta: string;
  cta2: string;
  cards: { t: string; d: string }[];
  about: { t: string; d: string };
  gallery: string[];
  band: string;
  bestFor: string;
  features: string[];
  pages: string[];
  /** what each photo shows: [hero, 1, 2, 3] */
  photos: [string, string, string, string];
};

export const designs: Design[] = [
  {
    slug: "savor",
    name: "Savor",
    brand: "Olive & Ember",
    category: "Restaurant & Café",
    industry: "restaurants",
    tagline: "Moody, mouth-watering and built to fill tables.",
    mood: ["Moody", "Elegant", "Appetising"],
    palette: { bg: "#120e0b", ink: "#f6ede1", ac: "#c4532a", ac2: "#e8b96a", soft: "#1f1813", on: "#ffffff" },
    font: "dmserif",
    layout: "overlay",
    icon: "utensils",
    nav: ["Menu", "Story", "Visit"],
    kicker: "Wood-fired kitchen · Est. 2014",
    headline: "Good food, made with fire.",
    sub: "Seasonal plates, natural wine and a table waiting for you tonight.",
    cta: "Reserve a table",
    cta2: "View menu",
    cards: [
      { t: "Cocktail bar", d: "House classics & seasonal pours" },
      { t: "Chef's table", d: "Six courses, one story" },
      { t: "Private dining", d: "Up to 40 guests" },
    ],
    about: { t: "Cooked over open flame", d: "A neighborhood kitchen cooking honest, seasonal food over live fire, every night of the week." },
    gallery: ["The plate", "The bar", "The kitchen", "The room"],
    band: "Book your table tonight",
    bestFor: "Restaurants, cafés, bars, bakeries, food trucks and caterers.",
    features: ["Mobile-first digital menu", "One-tap reservation & call buttons", "Google Maps and opening hours", "Food photo gallery", "Local SEO for “near me” searches"],
    pages: ["Home", "Menu", "About / Story", "Contact & Location"],
    photos: ["Plated dish served on a dark table", "Cocktail with orange garnish on a bar", "Chef plating a dish with tweezers", "Dimly lit restaurant dining room"],
  },
  {
    slug: "luxe-cuts",
    name: "Luxe Cuts",
    brand: "Gilded & Co.",
    category: "Salon, Barber & Spa",
    industry: "salons",
    tagline: "Black, gold and made for bookings.",
    mood: ["Luxury", "Dark", "Glamorous"],
    palette: { bg: "#0c0a08", ink: "#f3e9d4", ac: "#c9a45c", ac2: "#d9b877", soft: "#1a1612" },
    font: "cormorant",
    layout: "overlay",
    icon: "scissors",
    nav: ["Services", "Stylists", "Gallery"],
    kicker: "Love your hair",
    headline: "Beautiful hair, every day.",
    sub: "Cuts, color and blowouts by expert stylists in a calm, luxurious studio.",
    cta: "Book appointment",
    cta2: "See prices",
    cards: [
      { t: "The studio", d: "Cut & style from $45" },
      { t: "Color & balayage", d: "From $95" },
      { t: "Wash & blowout", d: "From $35" },
    ],
    about: { t: "Where beauty meets expertise", d: "Premium hair care in a relaxing space, with stylists who listen first and cut second." },
    gallery: ["Waves", "The studio", "Color", "Care"],
    band: "Time to shine. Book your appointment",
    bestFor: "Barbershops, hair salons, beauty studios, spas and nail bars.",
    features: ["Services & price list", "Online booking or WhatsApp appointment button", "Before/after gallery", "Team profiles", "Mobile-first for Instagram traffic"],
    pages: ["Home", "Services & Prices", "Gallery", "Contact & Booking"],
    photos: ["Woman with glossy, voluminous dark curls", "Hair salon with round lit mirrors", "Stylist applying foil highlights", "Client having her hair washed at the basin"],
  },
  {
    slug: "fixit-pro",
    name: "FixIt Pro",
    brand: "Northside Pros",
    category: "Contractors & Home Services",
    industry: "home-services",
    tagline: "Big call button. Clear trust. More booked jobs.",
    mood: ["Trustworthy", "Clean", "Direct"],
    palette: { bg: "#f5f8fc", ink: "#0a1a33", ac: "#1d4ed8", ac2: "#f97316", soft: "#e3ecf8" },
    font: "sans",
    layout: "overlay",
    icon: "wrench",
    nav: ["Services", "Areas", "Reviews"],
    kicker: "Repairs · Plumbing · Installs",
    headline: "Fast, reliable repairs. Done right.",
    sub: "Licensed local pros for repairs, plumbing and installs. Upfront pricing, same-day visits.",
    cta: "Call (555) 014-2290",
    cta2: "Get a free quote",
    cards: [
      { t: "Emergency repairs", d: "On site within the hour" },
      { t: "Bathroom installs", d: "Designed & fitted" },
      { t: "Kitchens & fixtures", d: "Clean, tidy work" },
    ],
    about: { t: "Why neighbours call us", d: "Honest quotes before we start, tidy work and every job guaranteed." },
    gallery: ["Repairs", "Water heaters", "Bathrooms", "Kitchens"],
    band: "Need help today? We're on our way",
    bestFor: "Plumbers, electricians, HVAC, builders, roofers and cleaners.",
    features: ["Sticky click-to-call button", "Quote request form", "Service-area section", "Licenses & guarantees section", "Project gallery"],
    pages: ["Home", "Services", "Service Areas", "Contact & Quote"],
    photos: ["Handyman repairing a kitchen fitting", "Plumber fitting a water heater", "Bright modern bathroom", "Modern kitchen with island"],
  },
  {
    slug: "haven-realty",
    name: "Haven",
    brand: "Haven Realty",
    category: "Real Estate",
    industry: "real-estate",
    tagline: "Editorial listings that attract serious buyers.",
    mood: ["Refined", "Airy", "Confident"],
    palette: { bg: "#f6f2ea", ink: "#14233a", ac: "#1f3a5f", ac2: "#b88a44", soft: "#ebe3d4", on: "#ffffff" },
    font: "cormorant",
    layout: "overlay",
    icon: "home",
    nav: ["Buy", "Sell", "About"],
    kicker: "Boutique real estate",
    headline: "Find the place you'll call home.",
    sub: "Local expertise, honest advice and homes worth falling for.",
    cta: "View listings",
    cta2: "Free valuation",
    cards: [
      { t: "Chef's kitchens", d: "Featured listings" },
      { t: "Quiet retreats", d: "New this week" },
      { t: "Light-filled living", d: "Open houses Sunday" },
    ],
    about: { t: "Meet your agent", d: "Fifteen years of local knowledge and one friendly point of contact from viewing to keys." },
    gallery: ["Exterior", "Kitchen", "Bedroom", "Living"],
    band: "Thinking of selling? Let's talk",
    bestFor: "Real estate agents, brokers, property managers and mortgage advisers.",
    features: ["Featured listings showcase", "Agent profile & credibility section", "Buyer and seller inquiry forms", "Neighborhood pages", "WhatsApp & call buttons"],
    pages: ["Home", "Listings", "About the Agent", "Contact"],
    photos: ["Modern villa with a swimming pool", "Marble kitchen with island seating", "Calm bedroom with large windows", "Bright living room with sofa"],
  },
  {
    slug: "pulse-fitness",
    name: "Pulse",
    brand: "PULSE",
    category: "Gym & Fitness",
    industry: "gyms-fitness",
    tagline: "High energy. Built to get people through the door.",
    mood: ["Energetic", "Dark", "Punchy"],
    palette: { bg: "#070709", ink: "#ffffff", ac: "#d4ff3a", ac2: "#ff3d71", soft: "#141419" },
    font: "anton",
    layout: "bold",
    icon: "dumbbell",
    nav: ["Classes", "Coaches", "Plans"],
    kicker: "First week free",
    headline: "Train harder. Live stronger.",
    sub: "Strength, boxing and conditioning classes with coaches who push you further.",
    cta: "Claim free week",
    cta2: "View timetable",
    cards: [
      { t: "Boxing", d: "Pads, bags & sparring" },
      { t: "Strength", d: "Barbell programs" },
      { t: "Conditioning", d: "45-minute burners" },
    ],
    about: { t: "Coaches who care", d: "Certified trainers, real programs and a community that shows up for you." },
    gallery: ["Lift", "Box", "Sweat", "Repeat"],
    band: "Your first week is on us",
    bestFor: "Gyms, personal trainers, boxing, CrossFit, yoga and pilates studios.",
    features: ["Class timetable", "Membership plans", "Free-trial sign-up form", "Coach profiles", "Transformation gallery"],
    pages: ["Home", "Classes & Timetable", "Memberships", "Contact"],
    photos: ["Athlete training with weights in a dark gym", "Boxing gym with heavy bags and a ring", "Woman lifting a barbell, black and white", "Dumbbells on a rack in dramatic light"],
  },
  {
    slug: "carewell",
    name: "CareWell",
    brand: "CareWell Dental",
    category: "Clinic, Dental & Health",
    industry: "clinics",
    tagline: "Calm, clean and reassuring for new patients.",
    mood: ["Calm", "Fresh", "Trustworthy"],
    palette: { bg: "#f3faf9", ink: "#0b2a31", ac: "#0f766e", ac2: "#5eead4", soft: "#dcf2ef" },
    font: "sans",
    layout: "split",
    icon: "stethoscope",
    nav: ["Treatments", "Our team", "Visit"],
    kicker: "Now welcoming new patients",
    headline: "Gentle care for brighter smiles.",
    sub: "Modern dentistry, friendly clinicians and online appointment requests.",
    cta: "Request appointment",
    cta2: "Our treatments",
    cards: [
      { t: "Check-ups & cleans", d: "For the whole family" },
      { t: "Whitening", d: "Brighter in one visit" },
      { t: "Emergency care", d: "Same-day appointments" },
    ],
    about: { t: "Care without the nerves", d: "A calm clinic, clear pricing and clinicians who take time to listen." },
    gallery: ["Clinic", "Check-ups", "Smiles", "Care"],
    band: "Request your appointment online",
    bestFor: "Dentists, clinics, physiotherapists, chiropractors and wellness practices.",
    features: ["Treatments pages", "Clinician profiles", "Appointment request form", "Hours, map & directions", "Accessible, easy-to-read design"],
    pages: ["Home", "Treatments", "Our Team", "Contact & Appointments"],
    photos: ["Bright modern clinic reception with plants", "Dentist examining a patient", "Close-up of a bright, healthy smile", "Stethoscope on a soft blue background"],
  },
  {
    slug: "lens-and-light",
    name: "Lens & Light",
    brand: "Mara Ellis",
    category: "Photographer & Creative",
    industry: "photographers",
    tagline: "Gallery-first, minimal and lightning fast.",
    mood: ["Minimal", "Editorial", "Cinematic"],
    palette: { bg: "#f7f5f2", ink: "#111111", ac: "#111111", ac2: "#c2410c", soft: "#ebe7e1" },
    font: "grotesk",
    layout: "editorial",
    icon: "camera",
    nav: ["Work", "About", "Inquire"],
    kicker: "Wedding · Portrait · Landscape",
    headline: "Moments, beautifully kept.",
    sub: "Natural, timeless photography for couples, people and brands.",
    cta: "Check availability",
    cta2: "View portfolio",
    cards: [
      { t: "Portraits", d: "Studio & natural light" },
      { t: "Weddings", d: "Full-day coverage" },
      { t: "Landscapes", d: "Fine-art prints" },
    ],
    about: { t: "About Mara", d: "A calm, unhurried approach that lets real moments happen in front of the lens." },
    gallery: ["Light", "Faces", "Vows", "Wild"],
    band: "Let's create something lasting",
    bestFor: "Photographers, videographers, artists, designers and freelancers.",
    features: ["Full-width, optimized galleries", "Project / story pages", "Pricing guide", "Booking inquiry form", "Fast image loading"],
    pages: ["Home", "Portfolio", "About", "Contact & Booking"],
    photos: ["Layered mountains at sunrise", "Black and white portrait of a woman", "Couple embracing at golden hour", "Silhouette of a deer at sunset"],
  },
  {
    slug: "shoply",
    name: "Bloom",
    brand: "Bloom Beauty",
    category: "Online Store",
    industry: "online-stores",
    tagline: "A soft, premium storefront that turns browsers into buyers.",
    mood: ["Soft", "Premium", "Feminine"],
    palette: { bg: "#fbf4f0", ink: "#2b1a22", ac: "#b4456b", ac2: "#d9a37f", soft: "#f3e2da" },
    font: "playfair",
    layout: "split",
    icon: "shopping",
    nav: ["Shop", "Rituals", "Journal"],
    kicker: "New · The glow edit",
    headline: "Skincare that feels like a ritual.",
    sub: "Clean formulas, free shipping over $50 and easy 30-day returns.",
    cta: "Shop the edit",
    cta2: "Best sellers",
    cards: [
      { t: "The glow set", d: "$48 · Best seller" },
      { t: "New arrivals", d: "Fresh this week" },
      { t: "Gift edits", d: "Wrapped with care" },
    ],
    about: { t: "Made with intention", d: "Small-batch formulas, recyclable packaging and products we use ourselves." },
    gallery: ["Serums", "Sets", "Edits", "Gifts"],
    band: "Free shipping on orders over $50",
    bestFor: "Beauty brands, boutiques, makers and small online shops.",
    features: ["Product & category pages", "Clear shopping journey", "Delivery & returns trust sections", "SEO-friendly product structure", "Fast, image-optimized pages"],
    pages: ["Home", "Shop", "Product page", "Contact"],
    photos: ["Golden serum drops and cream textures", "Pink skincare bottles and jars", "Rail of blush-toned clothing", "Pale blue handbag with sunglasses"],
  },
  {
    slug: "launchpad",
    name: "Launchpad",
    brand: "Orbit",
    category: "Startup & SaaS Landing Page",
    industry: "startups",
    tagline: "A conversion-focused launch page that feels funded.",
    mood: ["Modern", "Techy", "Gradient"],
    palette: { bg: "#07071a", ink: "#eef0ff", ac: "#6d4aff", ac2: "#22d3ee", soft: "#141436" },
    font: "grotesk",
    layout: "center",
    icon: "rocket",
    nav: ["Product", "Pricing", "Docs"],
    kicker: "Now in early access",
    headline: "Ship your idea. Skip the chaos.",
    sub: "The simple way to launch, learn and grow your product.",
    cta: "Join the waitlist",
    cta2: "Watch demo",
    cards: [
      { t: "Live in minutes", d: "No setup headaches" },
      { t: "Real-time insights", d: "Know what works" },
      { t: "Built to scale", d: "Secure by default" },
    ],
    about: { t: "Why Orbit", d: "One clear promise, proof that it works and a sign-up that takes ten seconds." },
    gallery: ["Flow", "Dashboard", "Insights", "Scale"],
    band: "Get early access today",
    bestFor: "Startups, SaaS products, apps, launches and campaigns.",
    features: ["Conversion-focused layout", "Waitlist / lead-capture form", "Features & pricing sections", "Fast, SEO-friendly foundation", "Social sharing preview"],
    pages: ["Landing page", "Features", "Pricing", "Contact"],
    photos: ["Flowing blue and violet abstract waves", "Glowing violet abstract light", "Analytics dashboard on a laptop", "Purple gradient abstract shape"],
  },
  {
    slug: "brightside",
    name: "Brightside",
    brand: "Hale & Partners",
    category: "Law, Accounting & Consulting",
    industry: "professional-services",
    tagline: "Authoritative, timeless and built for credibility.",
    mood: ["Professional", "Authoritative", "Timeless"],
    palette: { bg: "#faf8f3", ink: "#10213a", ac: "#10213a", ac2: "#b08a3e", soft: "#efe9dc" },
    font: "dmserif",
    layout: "split",
    icon: "briefcase",
    nav: ["Practice areas", "People", "Insights"],
    kicker: "Trusted advisors since 1998",
    headline: "Clear advice. Confident decisions.",
    sub: "Experienced attorneys and advisers helping families and businesses move forward.",
    cta: "Book a consultation",
    cta2: "Practice areas",
    cards: [
      { t: "Business law", d: "Contracts & disputes" },
      { t: "Estate planning", d: "Wills & trusts" },
      { t: "Tax advisory", d: "Plan with confidence" },
    ],
    about: { t: "Our approach", d: "Plain-English advice, fixed-fee options and no surprises on your bill." },
    gallery: ["Library", "The city", "Agreements", "Offices"],
    band: "Book your first consultation",
    bestFor: "Law firms, accountants, consultants, coaches and financial advisers.",
    features: ["Practice-area pages", "Team profiles & credentials", "Consultation booking form", "Insights / articles section", "Trust-first layout"],
    pages: ["Home", "Practice Areas", "Our People", "Contact"],
    photos: ["Wood-panelled library with warm lamps", "City skyline at night", "Hand signing a contract with a pen", "Modern glass-walled office"],
  },
  {
    slug: "greenleaf",
    name: "Greenleaf",
    brand: "Greenleaf",
    category: "Landscaping & Outdoor Services",
    industry: "home-services",
    tagline: "Lush, fresh and made for local quote requests.",
    mood: ["Natural", "Fresh", "Friendly"],
    palette: { bg: "#f4f7ef", ink: "#14301d", ac: "#166534", ac2: "#d9f99d", soft: "#e3eed8", on: "#ffffff" },
    font: "dmserif",
    layout: "overlay",
    icon: "leaf",
    nav: ["Services", "Projects", "Quote"],
    kicker: "Garden design & landscaping",
    headline: "Outdoor spaces you'll never want to leave.",
    sub: "Design, planting, patios and lawn care for homes and businesses.",
    cta: "Get a free quote",
    cta2: "See our projects",
    cards: [
      { t: "Garden design", d: "Planting plans" },
      { t: "Patios & pools", d: "Hardscaping" },
      { t: "Lawn care", d: "Weekly & seasonal" },
    ],
    about: { t: "Rooted locally", d: "Tidy crews, honest quotes and gardens that look better every season." },
    gallery: ["Lawns", "Beds", "Patios", "Crews"],
    band: "Get your free quote this week",
    bestFor: "Landscapers, gardeners, cleaners, pool and pest control, and other local services.",
    features: ["Quote request form", "Before/after project gallery", "Service-area section", "Seasonal offers banner", "Click-to-call button"],
    pages: ["Home", "Services", "Projects", "Contact"],
    photos: ["Lush green garden with a manicured lawn", "Colorful flower beds in a landscaped garden", "Pool terrace surrounded by greenery", "Gardener pushing a wheelbarrow across a lawn"],
  },
  {
    slug: "studio-nine",
    name: "Studio Nine",
    brand: "STUDIO/9",
    category: "Agency & Creative Portfolio",
    industry: "photographers",
    tagline: "Loud, confident and impossible to forget.",
    mood: ["Bold", "Creative", "Playful"],
    palette: { bg: "#ffe14a", ink: "#111111", ac: "#111111", ac2: "#ff4d2e", soft: "#fff0a0" },
    font: "anton",
    layout: "bold",
    icon: "sparkles",
    nav: ["Work", "Services", "Hello"],
    kicker: "Brand · Web · Motion",
    headline: "We make brands loud.",
    sub: "A small creative studio for bold businesses that refuse to blend in.",
    cta: "Start a project",
    cta2: "See work",
    cards: [
      { t: "Branding", d: "Identity systems" },
      { t: "Web", d: "Sites that stand out" },
      { t: "3D & motion", d: "Scroll-stopping content" },
    ],
    about: { t: "Hello", d: "A tiny team with big ideas, zero boring decks and a soft spot for color." },
    gallery: ["3D", "Brand", "Print", "Studio"],
    band: "Got a project? Say hello",
    bestFor: "Creative studios, freelancers, agencies and personal brands.",
    features: ["Case-study layouts", "Bold typography system", "Project filtering", "Contact / inquiry form", "Fast, animated sections"],
    pages: ["Home", "Work", "About", "Contact"],
    photos: ["Glossy 3D chrome shape on a yellow background", "Golden 3D shapes on a green background", "Design studio print work on a desk", "Photo studio with lights and backdrop"],
  },
];

export const getDesign = (slug: string) => designs.find((d) => d.slug === slug);

/** Photo URLs for a theme: [hero, 1, 2, 3] */
export const themePhotos = (slug: string) => ["hero", "1", "2", "3"].map((n) => `/images/themes/${slug}/${n}.webp`);

/* ───────── Trust & conversion sections shown inside each theme (sample content for demos) ───────── */
export type ThemeExtras = {
  /** utility bar above the nav */
  topbar?: string[];
  /** avatar pill in the hero, e.g. "2,400+ happy customers" */
  proof?: string;
  /** glass badge strip in the hero */
  badges?: { icon: IconName; t: string }[];
  /** property-search bar under the hero */
  search?: [string, string][];
  /** quick booking / quote bar title */
  booking?: string;
  features: { icon: IconName; t: string; d: string }[];
  stats: [string, string][];
  reviews: { q: string; n: string; r: string }[];
  info: [IconName, string, string][];
};

const hrs = (h: string): [IconName, string, string] => ["clock", "Opening hours", h];

export const themeExtras: Record<string, ThemeExtras> = {
  savor: {
    proof: "Loved by 3,000+ guests",
    features: [
      { icon: "utensils", t: "Seasonal menu", d: "Changes with the market" },
      { icon: "leaf", t: "Local farms", d: "Sourced within 50 miles" },
      { icon: "award", t: "Award-winning", d: "Chef-led kitchen" },
      { icon: "calendar", t: "Easy booking", d: "Reserve in seconds" },
    ],
    stats: [["10+", "Years cooking"], ["120", "Seats"], ["40", "Natural wines"], ["7", "Nights a week"]],
    reviews: [
      { q: "The best dinner we've had all year. That wood-fired lamb!", n: "Sarah M.", r: "Local guide" },
      { q: "Warm service, beautiful room and the cocktails are perfect.", n: "James R.", r: "Regular" },
      { q: "We booked online in seconds and the chef's table was magic.", n: "Priya K.", r: "Anniversary dinner" },
    ],
    info: [["pin", "Find us", "214 Ember Lane, Austin"], ["phone", "Reservations", "(555) 014-2201"], ["mail", "Email", "hello@oliveember.co"], hrs("Tue–Sun · 5pm–11pm")],
  },
  "luxe-cuts": {
    proof: "1,800+ five-star visits",
    features: [
      { icon: "sparkles", t: "Luxury products", d: "Salon-grade care" },
      { icon: "award", t: "Expert stylists", d: "Trained in color" },
      { icon: "leaf", t: "Natural ingredients", d: "Gentle on hair" },
      { icon: "clock", t: "On-time service", d: "Your time matters" },
    ],
    stats: [["12+", "Years styling"], ["8", "Expert stylists"], ["4.9", "Average rating"], ["15k", "Happy clients"]],
    reviews: [
      { q: "My color has never looked this good. Booking took a minute.", n: "Olivia P.", r: "Balayage" },
      { q: "Calm studio, real experts and they actually listen.", n: "Daniel W.", r: "Cut & style" },
      { q: "Worth every penny. I leave feeling like a new person.", n: "Mia L.", r: "Blowout" },
    ],
    info: [["pin", "Studio", "88 Gilded Row, Miami"], ["phone", "Bookings", "(555) 014-2244"], ["mail", "Email", "hello@gilded.co"], hrs("Mon–Sat · 9am–8pm")],
  },
  "fixit-pro": {
    topbar: ["(555) 014-2290", "help@northsidepros.co", "24/7 emergency service"],
    proof: "2,400+ jobs completed",
    badges: [
      { icon: "shield", t: "Licensed & insured" },
      { icon: "star", t: "5-star rated" },
      { icon: "clock", t: "Same-day visits" },
      { icon: "badge", t: "Work guaranteed" },
    ],
    booking: "Quick service. Book in 60 seconds.",
    features: [
      { icon: "zap", t: "Fast response", d: "On site within the hour" },
      { icon: "wallet", t: "Upfront pricing", d: "No surprise fees" },
      { icon: "users", t: "Skilled plumbers", d: "Licensed & vetted" },
      { icon: "shield", t: "Guaranteed work", d: "12-month warranty" },
    ],
    stats: [["25+", "Years of experience"], ["98%", "Customer satisfaction"], ["2.4k", "Jobs completed"], ["24/7", "Emergency service"]],
    reviews: [
      { q: "Burst pipe at midnight and they were here in 40 minutes.", n: "Mark T.", r: "Homeowner" },
      { q: "Clear quote, tidy work, and the price was exactly as promised.", n: "Linda G.", r: "Bathroom refit" },
      { q: "Friendly, fast and honest. Our go-to team now.", n: "Chris B.", r: "Landlord" },
    ],
    info: [["pin", "Service area", "Greater Denver & suburbs"], ["phone", "24/7 line", "(555) 014-2290"], ["mail", "Email", "help@northsidepros.co"], hrs("Open 24 hours")],
  },
  "haven-realty": {
    search: [["Location", "Any location"], ["Property type", "Any type"], ["Price range", "Any price"]],
    proof: "500+ families moved home",
    features: [
      { icon: "home", t: "Trusted agency", d: "Local experts" },
      { icon: "shield", t: "Secure transactions", d: "Buy and sell safely" },
      { icon: "headphones", t: "Dedicated support", d: "Here for you, always" },
      { icon: "trending", t: "Market insight", d: "Price it right" },
    ],
    stats: [["15+", "Years in the market"], ["$480M", "Homes sold"], ["500+", "Happy families"], ["21", "Days avg. to sell"]],
    reviews: [
      { q: "They made buying our first home simple and stress-free.", n: "Emma & Leo", r: "First-time buyers" },
      { q: "Professional, responsive and truly dedicated to us.", n: "Karim B.", r: "Seller" },
      { q: "An exceptional experience from viewing to keys.", n: "Fatima Z.", r: "Buyer" },
    ],
    info: [["pin", "Office", "12 Harbor View, San Diego"], ["phone", "Call", "(555) 014-2312"], ["mail", "Email", "hello@havenrealty.co"], hrs("Mon–Sat · 9am–6pm")],
  },
  "pulse-fitness": {
    proof: "1,200+ members strong",
    features: [
      { icon: "dumbbell", t: "Modern equipment", d: "Top-quality machines" },
      { icon: "users", t: "Expert trainers", d: "Certified coaches" },
      { icon: "file", t: "Personal plans", d: "Workout + nutrition" },
      { icon: "handshake", t: "Real community", d: "Keeps you consistent" },
    ],
    stats: [["30+", "Classes a week"], ["12", "Certified coaches"], ["1.2k", "Members"], ["5am", "Doors open"]],
    reviews: [
      { q: "Down 12kg and stronger than ever. The coaches are elite.", n: "Ryan S.", r: "Member, 1 yr" },
      { q: "Best boxing classes in the city, hands down.", n: "Ana C.", r: "Boxing" },
      { q: "Signed up online in a minute. First week free sold me.", n: "Tom H.", r: "New member" },
    ],
    info: [["pin", "Gym", "500 Forge St, Chicago"], ["phone", "Call", "(555) 014-2388"], ["mail", "Email", "team@pulse.fit"], hrs("Mon–Sun · 5am–10pm")],
  },
  carewell: {
    topbar: ["(555) 014-2350", "care@carewell.co", "Same-day emergency care"],
    proof: "4,000+ patients smiling",
    badges: [
      { icon: "shield", t: "Insurance accepted" },
      { icon: "star", t: "5-star care" },
      { icon: "calendar", t: "Online booking" },
    ],
    booking: "Request an appointment in 60 seconds.",
    features: [
      { icon: "stethoscope", t: "Gentle dentistry", d: "Calm, pain-aware care" },
      { icon: "users", t: "Experienced team", d: "Board-certified" },
      { icon: "wallet", t: "Clear pricing", d: "Plans for families" },
      { icon: "clock", t: "Evening hours", d: "Fits your schedule" },
    ],
    stats: [["18+", "Years of care"], ["4k", "Patients"], ["98%", "Would recommend"], ["Same-day", "Emergencies"]],
    reviews: [
      { q: "I used to dread the dentist. Not anymore, they're so gentle.", n: "Hannah R.", r: "Patient" },
      { q: "Booked online, seen the same week, and the price was clear.", n: "Victor N.", r: "Check-up" },
      { q: "The kids actually look forward to visits now.", n: "Grace O.", r: "Family plan" },
    ],
    info: [["pin", "Clinic", "301 Willow Ave, Seattle"], ["phone", "Call", "(555) 014-2350"], ["mail", "Email", "care@carewell.co"], hrs("Mon–Fri · 8am–7pm")],
  },
  "lens-and-light": {
    proof: "200+ couples photographed",
    features: [
      { icon: "camera", t: "Natural style", d: "Unposed, real moments" },
      { icon: "clock", t: "Fast delivery", d: "Gallery in 3 weeks" },
      { icon: "award", t: "Published work", d: "Editorial features" },
      { icon: "globe", t: "Travel ready", d: "Anywhere in the US" },
    ],
    stats: [["9", "Years shooting"], ["200+", "Weddings"], ["50k", "Photos delivered"], ["3 wks", "Gallery delivery"]],
    reviews: [
      { q: "She captured moments we didn't even know happened.", n: "Claire & Ben", r: "Wedding" },
      { q: "Relaxed, kind and the photos are pure art.", n: "Nora J.", r: "Portraits" },
      { q: "Our brand shoot lifted our whole website.", n: "Ivy Studio", r: "Brand shoot" },
    ],
    info: [["pin", "Based in", "Portland, Oregon"], ["phone", "Call", "(555) 014-2477"], ["mail", "Email", "hello@maraellis.com"], hrs("Replies within 24h")],
  },
  shoply: {
    topbar: ["Free shipping over $50", "30-day easy returns", "Secure checkout"],
    proof: "12,000+ happy customers",
    features: [
      { icon: "leaf", t: "Clean formulas", d: "No nasties, ever" },
      { icon: "send", t: "Free shipping", d: "On orders over $50" },
      { icon: "refresh", t: "Easy returns", d: "30 days, no fuss" },
      { icon: "lock", t: "Secure checkout", d: "Cards & wallets" },
    ],
    stats: [["12k", "Customers"], ["4.8", "Average rating"], ["48h", "Dispatch"], ["100%", "Recyclable packs"]],
    reviews: [
      { q: "My skin has never felt this soft. The glow set is magic.", n: "Sofia A.", r: "Verified buyer" },
      { q: "Beautiful packaging and it arrived in two days.", n: "Leah M.", r: "Verified buyer" },
      { q: "Checkout was so easy. Already ordered again!", n: "Zara Q.", r: "Verified buyer" },
    ],
    info: [["send", "Shipping", "US-wide, 2–4 days"], ["refresh", "Returns", "30 days, free"], ["mail", "Email", "hello@bloombeauty.co"], hrs("Support · Mon–Fri")],
  },
  launchpad: {
    proof: "Join 8,000+ early users",
    features: [
      { icon: "zap", t: "Live in minutes", d: "No setup headaches" },
      { icon: "chart", t: "Real-time insights", d: "Know what works" },
      { icon: "lock", t: "Secure by default", d: "SOC-ready" },
      { icon: "layers", t: "Integrations", d: "Works with your stack" },
    ],
    stats: [["8k+", "Early users"], ["99.9%", "Uptime"], ["4 min", "Average setup"], ["24/7", "Support"]],
    reviews: [
      { q: "We launched our beta in a weekend. Unreal.", n: "Alex F.", r: "Founder" },
      { q: "The insights paid for themselves in a week.", n: "Mina S.", r: "Product lead" },
      { q: "Finally a tool our whole team actually uses.", n: "Jon D.", r: "CTO" },
    ],
    info: [["globe", "Remote", "Built for teams everywhere"], ["message", "Chat", "In-app, 24/7"], ["mail", "Email", "hi@orbit.app"], ["book", "Docs", "docs.orbit.app"]],
  },
  brightside: {
    topbar: ["(555) 014-2520", "office@haleandpartners.com", "Free 20-minute consultation"],
    proof: "1,000+ clients advised",
    badges: [
      { icon: "award", t: "Top-rated firm" },
      { icon: "shield", t: "Fully insured" },
      { icon: "handshake", t: "Fixed-fee options" },
    ],
    features: [
      { icon: "briefcase", t: "Experienced", d: "25+ years in practice" },
      { icon: "wallet", t: "Clear fees", d: "No surprises" },
      { icon: "users", t: "Personal service", d: "One point of contact" },
      { icon: "clock", t: "Fast replies", d: "Within one business day" },
    ],
    stats: [["25+", "Years in practice"], ["1k+", "Clients advised"], ["14", "Attorneys & advisers"], ["96%", "Client retention"]],
    reviews: [
      { q: "Clear advice in plain English. We felt in safe hands.", n: "Robert K.", r: "Business owner" },
      { q: "They handled our estate plan with real care.", n: "Helen S.", r: "Estate planning" },
      { q: "Responsive, sharp and fair on fees.", n: "Omar V.", r: "Startup founder" },
    ],
    info: [["pin", "Office", "1 Liberty Plaza, New York"], ["phone", "Call", "(555) 014-2520"], ["mail", "Email", "office@haleandpartners.com"], hrs("Mon–Fri · 8:30am–6pm")],
  },
  greenleaf: {
    topbar: ["(555) 014-2610", "hello@greenleaf.co", "Free on-site quotes"],
    proof: "900+ gardens transformed",
    badges: [
      { icon: "leaf", t: "Eco-friendly" },
      { icon: "shield", t: "Licensed & insured" },
      { icon: "star", t: "5-star rated" },
    ],
    features: [
      { icon: "leaf", t: "Garden design", d: "Planting plans" },
      { icon: "home", t: "Hardscaping", d: "Patios & paths" },
      { icon: "calendar", t: "Lawn care plans", d: "Weekly & seasonal" },
      { icon: "badge", t: "Tidy crews", d: "We leave it spotless" },
    ],
    stats: [["14+", "Years outdoors"], ["900+", "Gardens"], ["4.9", "Average rating"], ["Free", "On-site quotes"]],
    reviews: [
      { q: "Our backyard went from bare to beautiful in two weeks.", n: "Jenna P.", r: "Homeowner" },
      { q: "Honest quote and the crew was incredibly tidy.", n: "Dave L.", r: "Patio build" },
      { q: "Our lawn has never looked better.", n: "Rosa M.", r: "Lawn plan" },
    ],
    info: [["pin", "Serving", "Raleigh & the Triangle"], ["phone", "Call", "(555) 014-2610"], ["mail", "Email", "hello@greenleaf.co"], hrs("Mon–Sat · 7am–6pm")],
  },
  "studio-nine": {
    proof: "60+ brands launched",
    features: [
      { icon: "palette", t: "Brand identity", d: "Logos to systems" },
      { icon: "layout", t: "Websites", d: "Built to convert" },
      { icon: "sparkles", t: "3D & motion", d: "Scroll-stopping" },
      { icon: "trending", t: "Growth", d: "Social & campaigns" },
    ],
    stats: [["60+", "Brands launched"], ["11", "Design awards"], ["4", "Weeks avg. sprint"], ["100%", "Bold ideas"]],
    reviews: [
      { q: "They made our brand impossible to ignore.", n: "Kai R.", r: "Founder, Fizz" },
      { q: "Fast, fun and the work speaks for itself.", n: "Lena O.", r: "Marketing lead" },
      { q: "Our new site doubled inquiries in a month.", n: "Sam Y.", r: "CEO" },
    ],
    info: [["pin", "Studio", "Brooklyn, New York"], ["phone", "Call", "(555) 014-2699"], ["mail", "Email", "hello@studio9.co"], ["message", "Instagram", "@studio.nine"]],
  },
};

export const avatars = ["/images/people/a1.webp", "/images/people/a2.webp", "/images/people/a3.webp", "/images/people/a4.webp"];