import Link from "next/link";
import { services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import { Picture } from "./Picture";

const social = [
  { name: "LinkedIn", href: site.social.linkedin },
  { name: "Facebook", href: site.social.facebook },
  { name: "Instagram", href: site.social.instagram },
];

const company = [
  { href: "/work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/guides/small-business-website-cost", label: "Website cost guide" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
];

const listed = [
  "small-business-websites",
  "ecommerce-website-design",
  "startup-website-design",
  "website-redesign",
  "website-repairs-and-updates",
];

export function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="g">
          <div>
            <Link className="logo" href="/" aria-label={`${site.name} home`}>
              <Picture name="logo-full" alt="" sizes="330px" />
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
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.name}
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
                    <Link href={`/services/${service.slug}`}>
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
