import type { Guide } from "./guides";
import { packages } from "./packages";
import type { Service } from "./services";
import { absoluteUrl, site } from "./site";

const areaServed = [{ "@type": "Country", name: "United States" }, "Worldwide"];
const organizationId = absoluteUrl("/#organization");

/** On the home page only: who we are, and the name to show in search results. */
export const homeData = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/logo-square.png"),
      description: site.description,
      email: site.email,
      areaServed,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.whatsapp.display,
        email: site.email,
        availableLanguage: "English",
      },
      sameAs: Object.values(site.social),
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: site.name,
      url: absoluteUrl("/"),
      publisher: { "@id": organizationId },
    },
  ],
};

export const breadcrumbData = (items: { href: string; label: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    item: absoluteUrl(item.href),
  })),
});

export const serviceData = (service: Service) => ({
  "@type": "Service",
  name: service.seo.title,
  serviceType: service.title,
  description: service.seo.description,
  url: absoluteUrl(`/services/${service.slug}`),
  areaServed,
  provider: { "@type": "Organization", "@id": organizationId, name: site.name },
});

export const packagesData = {
  "@type": "Service",
  name: "Website design packages",
  url: absoluteUrl("/pricing"),
  areaServed,
  provider: { "@type": "Organization", "@id": organizationId, name: site.name },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website design packages",
    itemListElement: packages.map((item) => ({
      "@type": "Offer",
      name: `${item.name} package`,
      description: `${item.pages}. ${item.summary}`,
      price: item.price.replace("$", ""),
      priceCurrency: "USD",
      url: absoluteUrl("/pricing"),
    })),
  },
};

export const guideData = (guide: Guide) => ({
  "@type": "Article",
  headline: guide.title,
  description: guide.description,
  image: absoluteUrl("/og.jpg"),
  datePublished: guide.published,
  dateModified: guide.updated,
  mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
  author: {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: absoluteUrl("/"),
  },
  publisher: {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
  },
});
