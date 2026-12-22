import fs from "node:fs";
import path from "node:path";

/**
 * Photos live in public/images/<key>.webp (free-license Unsplash images, see public/images/CREDITS.txt).
 * Replace any file with your own photo of the same name and it is picked up automatically.
 */
const exts = ["webp", "jpg", "jpeg", "png"];

/** Public URL of images/<key>.<ext> if it exists, e.g. photo("services/seo-services"). */
export function photo(key: string): string | undefined {
  for (const ext of exts) {
    const rel = `images/${key}.${ext}`;
    try {
      if (fs.existsSync(path.join(process.cwd(), "public", rel))) return `/${rel}`;
    } catch {
      /* ignore */
    }
  }
  return undefined;
}

/** Industry hero photo: public/images/<industry-slug>/hero.webp */
export const heroPhoto = (slug: string) => photo(`${slug}/hero`);

/** Alt text describing what each photo actually shows. Update it if you swap a photo. */
export const photoAlts: Record<string, string> = {
  restaurants: "Warmly lit restaurant dining room with set tables in the evening",
  salons: "Modern hair salon with styling chairs and round mirrors on a dark green wall",
  "home-services": "Plumbing and electrical hand tools in a work bag",
  "real-estate": "Modern two-storey house with glowing windows at dusk",
  "gyms-fitness": "Dark modern gym with weight machines under blue light strips",
  clinics: "Clean, bright dental treatment room with a patient chair",
  photographers: "Photographer with a camera on a tripod silhouetted against a sunset",
  "online-stores": "Premium black gift boxes tied with pink ribbon, ready to ship",
  startups: "Laptop showing a startup analytics dashboard with charts",
  "professional-services": "Professional writing notes at a tidy desk with keyboard and mouse",
  "site/story-design": "Website design on a large monitor in a designer's studio",
  "site/story-sketch": "Designer sketching website wireframes by hand on paper",
  "site/story-phone": "Hands holding a smartphone showing a mobile website",
  "site/cta": "Laptop glowing in the dark",
  "services/web-development": "Code on screens lit by a warm backlit keyboard",
  "services/website-design": "Designer's desk with a website layout on screen under purple light",
  "services/software-development": "Source code on a dark monitor",
  "services/web-app-development": "Web app open on a monitor in a dark workspace",
  "services/ecommerce-development": "Customer shopping on an online store on a smartphone",
  "services/website-redesign": "Pencil sketch of a new website layout",
  "services/seo-services": "Google search open on a phone",
  "services/landing-page-design": "Laptop showing a modern landing page",
  "blog/how-much-does-a-website-cost": "Calculator on top of budget charts",
  "blog/what-does-a-100-dollar-website-include": "Desk setup with a monitor and keyboard under teal light",
  "blog/web-development-vs-web-design": "Interface design open on a laptop",
  "blog/local-seo-checklist-small-business-website": "Hand holding a phone showing a local map search",
  "blog/do-small-businesses-need-a-website": "Small shop front lit up at night",
  "blog/how-to-choose-a-web-developer": "Developer's monitors showing code at night",
  "blog/website-launch-checklist": "Hand writing a checklist in a notebook",
};

// Cost guides reuse the matching industry photo.
Object.assign(photoAlts, {
  "blog/restaurant-website-cost": photoAlts["restaurants"],
  "blog/plumber-contractor-website-cost": photoAlts["home-services"],
  "blog/salon-website-cost": photoAlts["salons"],
  "blog/dental-website-cost": photoAlts["clinics"],
  "blog/real-estate-agent-website-cost": photoAlts["real-estate"],
  "blog/gym-website-cost": photoAlts["gyms-fitness"],
  "blog/cheap-website-design": photoAlts["services/website-design"],
  "blog/wix-vs-hiring-a-web-designer": photoAlts["site/story-sketch"],
});

/** Guides without a photo of their own borrow one from elsewhere on the site. */
const postCovers: Record<string, string> = {
  "get-your-business-on-google-maps": "services/seo-services",
  "online-store-website-cost": "services/ecommerce-development",
  "website-accessibility-ada-small-business": "site/story-phone",
};
/** Photo key for a blog post cover. */
export const postCoverKey = (slug: string) => (photo(`blog/${slug}`) ? `blog/${slug}` : (postCovers[slug] ?? "site/story-design"));

export const photoAlt = (key: string, fallback = "") => photoAlts[key] ?? fallback;
