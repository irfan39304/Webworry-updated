import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./brand.css";
import "./shop.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";
import ClickSignals from "@/components/ClickSignals";
import PreviewSync from "@/components/PreviewSync";
import Analytics from "@/components/Analytics";
import NavProgress from "@/components/NavProgress";
import JsonLd from "@/components/JsonLd";
import { WhatsAppIcon, type IconName } from "@/components/Icon";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

// The fonts are bundled with the site, so nothing is downloaded from Google when it starts or builds.
const display = localFont({ src: "../lib/fonts/sofia-sans-condensed.woff2", weight: "1 1000", variable: "--font-display", display: "swap" });
const body = localFont({ src: "../lib/fonts/instrument-sans.woff2", weight: "400 700", variable: "--font-body", display: "swap" });
// Only the theme previews use these, so the browser fetches them when a page needs them.
const themeDisplay = localFont({ src: "../lib/fonts/manrope.woff2", weight: "200 800", variable: "--font-theme", display: "swap", preload: false });
const themeBody = localFont({ src: "../lib/fonts/inter.woff2", weight: "100 900", variable: "--font-theme-body", display: "swap", preload: false });
const serif = localFont({ src: "../lib/fonts/playfair-display.woff2", weight: "400 900", variable: "--font-serif", display: "swap", preload: false, adjustFontFallback: "Times New Roman" });

const title = "Web Development & Website Design from $100 | WebWorry";
const description =
  "Fast, mobile-friendly, SEO-ready websites for small businesses and startups. Professional packages from just $100: your price fixed in writing, and you own it.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | WebWorry" },
  description,
  applicationName: site.name,
  keywords: [
    "web development company",
    "affordable website design",
    "$100 website",
    "software development",
    "website design for small business usa",
    "cheap website design",
    "small business website",
    "website development company",
    "responsive web design",
    "SEO friendly website",
    "web design for startups",
    "landing page design",
    "ecommerce website development",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false },
  category: "technology",
  alternates: {
    canonical: "/",
    languages: { "en-US": "/", "x-default": "/" },
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "WebWorry guides" }] },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const globalSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: { "@type": "ImageObject", "@id": `${site.url}/#logo`, url: `${site.url}/logo-mark.png`, contentUrl: `${site.url}/logo-mark.png`, width: 320, height: 320, caption: site.name },
    image: `${site.url}/opengraph-image`,
    slogan: site.slogan,
    email: site.email,
    telephone: site.telephone,
    description: site.description,
    foundingLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "PK" } },
    areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "Place", name: "Worldwide" }],
    knowsAbout: ["Web development", "Website design", "Software development", "Web application development", "E-commerce development", "Website redesign", "Local SEO", "Landing page design", "Next.js", "React"],
    ...(site.socials.length ? { sameAs: site.socials } : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: site.telephone,
        availableLanguage: ["English"],
        areaServed: ["US", "Worldwide"],
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  },
  {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${site.url}/#catalog`,
    name: "Website packages",
    url: `${site.url}/pricing`,
    itemListElement: [
      { "@type": "Offer", name: "Starter website (up to 5 pages)", price: "100", priceCurrency: "USD", url: `${site.url}/100-dollar-website` },
      { "@type": "Offer", name: "Business website (up to 12 pages)", price: "249", priceCurrency: "USD", url: `${site.url}/pricing` },
      { "@type": "Offer", name: "Growth website (up to 30 pages)", price: "499", priceCurrency: "USD", url: `${site.url}/pricing` },
    ],
  },
];

const navItems = (list: { slug: string; name: string; icon: IconName }[]) => list.map(({ slug, name, icon }) => ({ slug, name, icon }));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${themeDisplay.variable} ${themeBody.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS is running, so content is always visible to crawlers & no-JS users. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={globalSchema} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header services={navItems(services)} industries={navItems(industries)} />
        <main id="main">{children}</main>
        <Footer />
        <aside aria-label="Chat with us">
        <a
          className="wa-float"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with WebWorry on WhatsApp"
        >
          <WhatsAppIcon size={26} />
        </a>
        </aside>
        <Animations />
        <ClickSignals />
        <PreviewSync />
        <Analytics />
        <NavProgress />
      </body>
    </html>
  );
}
