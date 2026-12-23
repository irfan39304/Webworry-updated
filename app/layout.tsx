import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/red-hat-display/wght.css";
import "@fontsource-variable/red-hat-text/wght.css";
import "./globals.css";
import { Contact } from "@/components/Contact";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Webworry", template: "%s | Webworry" },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#101c3f" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.whatsapp.display,
  areaServed: "US",
  priceRange: "$100 to $499",
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">
          {children}
          <Contact />
        </main>
        <Footer />
        <Dock />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
