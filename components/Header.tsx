"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/data/services";
import { mainNav, site } from "@/data/site";
import { concepts } from "@/data/work";
import { Icon } from "./Icon";
import { QuoteLink, WhatsAppLink } from "./links";
import { Picture } from "./Picture";

type Panel = "services" | "work" | "phone";

const featured = concepts.filter((item) =>
  ["restaurant", "clinic", "store", "startup"].includes(item.slug),
);

export function Header() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Panel | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const toggle = (panel: Panel) =>
    setOpen((current) => (current === panel ? null : panel));
  const close = () => setOpen(null);
  const isCurrent = (href: string) => pathname.replace(/\/$/, "") === href;
  const current = (href: string) =>
    isCurrent(href) ? ("page" as const) : undefined;

  useEffect(close, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      header.current
        ?.querySelector<HTMLElement>("[aria-expanded=true]")
        ?.focus();
      close();
    };
    const onClick = (event: MouseEvent) => {
      if (!event.composedPath().includes(header.current!)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    document.body.style.overflow = open === "phone" ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.body.style.overflow = "";
    };
  }, [open]);

  const menuButton = (panel: "services" | "work", label: string) => (
    <button
      type="button"
      aria-expanded={open === panel}
      aria-controls={`menu-${panel}`}
      aria-current={current(`/${panel}`)}
      onClick={() => toggle(panel)}
    >
      {label} <Icon as={ChevronDown} />
    </button>
  );

  return (
    <header
      ref={header}
      className={`top${scrolled ? " on" : ""}${open ? " open" : ""}`}
    >
      <div className="w">
        <Link
          className="logo"
          href="/"
          aria-label={`${site.name} home`}
          onClick={close}
        >
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            <li>{menuButton("services", "Services")}</li>
            <li>{menuButton("work", "Work")}</li>
            <li>
              <Link href="/#process" onClick={close}>
                Process
              </Link>
            </li>
            <li>
              <Link href="/pricing" aria-current={current("/pricing")}>
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/about" aria-current={current("/about")}>
                About
              </Link>
            </li>
            <li>
              <WhatsAppLink>WhatsApp</WhatsAppLink>
            </li>
          </ul>
        </nav>
        <QuoteLink arrow={false}>Get a quote</QuoteLink>
        <button
          type="button"
          className="burg"
          aria-label={open === "phone" ? "Close menu" : "Open menu"}
          aria-expanded={open === "phone"}
          aria-controls="menu-phone"
          onClick={() => toggle("phone")}
        >
          <Icon as={open === "phone" ? X : Menu} />
        </button>
      </div>

      <div
        className={`mega m-s${open === "services" ? " vis" : ""}`}
        id="menu-services"
      >
        <div className="w">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              onClick={close}
            >
              <Icon as={service.icon} />
              <span>{service.title}</span>
            </Link>
          ))}
          <Link className="all" href="/services" onClick={close}>
            All services <Icon as={ArrowRight} />
          </Link>
        </div>
      </div>

      <div
        className={`mega m-w${open === "work" ? " vis" : ""}`}
        id="menu-work"
      >
        <div className="w">
          {featured.map((item) => (
            <Link key={item.slug} href={`/work#${item.slug}`} onClick={close}>
              <Picture name={`${item.slug}-desk`} alt="" sizes="310px" />
              {item.label} concept
            </Link>
          ))}
          <Link className="all" href="/work" onClick={close}>
            See all concepts <Icon as={ArrowRight} />
          </Link>
        </div>
      </div>

      <nav className="sheet" id="menu-phone" aria-label="Phone menu">
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current(item.href)}
            onClick={close}
          >
            {item.label} <Icon as={ArrowRight} />
          </Link>
        ))}
        <p>
          WhatsApp {site.whatsapp.display}
          <br />
          {site.email}
        </p>
      </nav>
    </header>
  );
}
