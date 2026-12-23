/** Contact details and links. Change them here and every page updates. */
export const site = {
  name: "WebWorry",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://webworry.com",
  description:
    "WebWorry designs small business and startup websites across the US. Packages from $100 for 3 to 5 pages, with prices agreed before work starts.",
  email: "hello@webworry.com",
  whatsapp: { display: "+1 225 483 5392", number: "12254835392" },
  social: {
    linkedin: "https://www.linkedin.com/company/web-worry/",
    facebook: "https://www.facebook.com/profile.php?id=61597768506061",
    instagram: "https://www.instagram.com/webw.orry/",
  },
};

/** Full address of a page, always in the form the site is served in. */
export const absoluteUrl = (path: string) => {
  const isPage = !/[#.]/.test(path) && !path.endsWith("/");
  return new URL(isPage ? `${path}/` : path, site.url).href;
};

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsapp.number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
