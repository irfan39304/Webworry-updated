"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon, WhatsAppIcon, type IconName } from "./Icon";
import { whatsappLink } from "@/lib/site";

type Dd = "services" | "industries" | null;

/** Services grouped in plain language, so small business owners can find the right one quickly. */
const serviceGroups: { title: string; items: [slug: string, label: string][] }[] = [
  { title: "Websites", items: [["website-design", "Website design"], ["website-redesign", "Website redesign"], ["landing-page-design", "Landing pages"], ["web-development", "Website development"]] },
  { title: "Sell & get found", items: [["ecommerce-development", "Online store"], ["seo-services", "Get found on Google (SEO)"]] },
  { title: "Custom software", items: [["web-app-development", "Web apps"], ["software-development", "Custom software"]] },
];
type NavItem = { slug: string; name: string; icon: IconName };

/** `services` and `industries` are passed in by the layout, so their full page text never reaches the browser. */
export default function Header({ services, industries }: { services: NavItem[]; industries: NavItem[] }) {
  const iconFor = (slug: string) => services.find((s) => s.slug === slug)?.icon ?? "globe";
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<Dd>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setShowBar(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The sticky phone bar would cover the quote form, so step aside while the form is on screen.
  useEffect(() => {
    setAtForm(false);
    const form = document.querySelector("#contact .form-card");
    if (!form?.parentElement) return;
    const io = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting));
    io.observe(form.parentElement);
    return () => io.disconnect();
  }, [pathname]);

  // Escape or a click elsewhere closes an open menu.
  useEffect(() => {
    if (!dd && !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) burgerRef.current?.focus();
      setDd(null);
      setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setDd(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [dd, open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setDd(null);
  };
  const toggle = (k: Exclude<Dd, null>) => setDd((v) => (v === k ? null : k));

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className={`hdr${scrolled || open ? " scrolled" : ""}`}>
        <div className="wrap hdr-in">
          <Link href="/" className="brand" aria-label="WebWorry home" onClick={close}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo" src="/logo-mark-80.webp" alt="" width={40} height={40} />
            <span className="brand-name">
              Web<i>Worry</i>
            </span>
          </Link>

          <nav ref={navRef} id="main-nav" className={`nav${open ? " open" : ""}`} aria-label="Main navigation">
            <Link href="/designs" onClick={close}>
              Themes
            </Link>

            <div className={`dd${dd === "services" ? " dd-open" : ""}`}>
              <Link href="/services" onClick={close}>
                Services
              </Link>
              <button className="dd-btn" aria-label="Show services menu" aria-expanded={dd === "services"} onClick={() => toggle("services")}>
                <Icon name="chevron" size={16} />
              </button>
              <div className="dd-panel dd-groups">
                {serviceGroups.map((g) => (
                  <div className="dd-group" key={g.title}>
                    <span className="dd-h">{g.title}</span>
                    {g.items.map(([slug, label]) => (
                      <Link key={slug} prefetch={false} href={`/services/${slug}`} onClick={close}>
                        <Icon name={iconFor(slug)} size={16} /> {label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link className="dd-all" href="/services" onClick={close}>
                  Not sure? See which service fits <Icon name="arrow-up-right" size={14} />
                </Link>
              </div>
            </div>

            <Link href="/pricing" onClick={close}>
              Pricing
            </Link>

            <div className={`dd${dd === "industries" ? " dd-open" : ""}`}>
              <Link href="/websites-for" onClick={close}>
                Who we help
              </Link>
              <button className="dd-btn" aria-label="Show industries menu" aria-expanded={dd === "industries"} onClick={() => toggle("industries")}>
                <Icon name="chevron" size={16} />
              </button>
              <div className="dd-panel dd-wide">
                {industries.map((i) => (
                  <Link key={i.slug} prefetch={false} href={`/websites-for/${i.slug}`} onClick={close}>
                    <Icon name={i.icon} size={16} /> {i.name}
                  </Link>
                ))}
                <Link className="dd-all" href="/websites-for" onClick={close}>
                  All industries <Icon name="arrow-up-right" size={14} />
                </Link>
              </div>
            </div>

            <Link className="nav-check" href="/free-website-checker" onClick={close}>
              <Icon name="gauge" size={15} /> Check my website <span className="nav-free">Free</span>
            </Link>
            <Link href="/blog" onClick={close}>
              Blog
            </Link>
            <Link href="/about" onClick={close}>
              About
            </Link>
            <Link className="nav-m-only" href="/contact" onClick={close}>
              Contact
            </Link>

            <Link className="btn btn-lime nav-cta-m" href="/contact" data-plan="starter" onClick={close}>
              Get my $100 website <Icon name="arrow-up-right" size={16} />
            </Link>
          </nav>

          <Link className="btn btn-lime hdr-cta" href="/contact" data-plan="starter">
            Get my $100 website <Icon name="arrow-up-right" size={16} />
          </Link>

          <button ref={burgerRef} className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </header>

      <aside className={`mcta${showBar && !atForm ? " show" : ""}`} aria-label="Quick contact" inert={!showBar || atForm}>
        <Link className="btn btn-lime" href="/contact" data-plan="starter">
          Get my $100 website
        </Link>
        <a className="btn btn-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <WhatsAppIcon size={20} /> <span>WhatsApp</span>
        </a>
      </aside>
    </>
  );
}
