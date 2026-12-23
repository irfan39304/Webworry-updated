import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import { Icon } from "./Icon";

const social = [
  { name: "LinkedIn", href: site.social.linkedin, icon: Linkedin },
  { name: "Facebook", href: site.social.facebook, icon: Facebook },
  { name: "Instagram", href: site.social.instagram, icon: Instagram },
];

const company = [
  { href: "/work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
];

const listed = [
  "business-websites",
  "online-stores",
  "bookings",
  "startup-launches",
  "redesigns",
];

export function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="g">
          <div>
            <Link className="logo" href="/">
              {site.name}
            </Link>
            <p>
              Websites for small businesses, startups and the people running
              them.
            </p>
            <div className="soc">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon as={item.icon} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services
                .filter((service) => listed.includes(service.slug))
                .map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services#${service.slug}`}>
                      {service.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h3>{site.name}</h3>
            <ul>
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Link href="/contact">Get a quote</Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="base">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
