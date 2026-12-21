import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import BrandRibbon from "./BrandRibbon";
import { Icon, type IconName } from "./Icon";
import { breadcrumbSchema } from "@/lib/seo";
import { d } from "@/lib/ui";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {crumbs.map((c, i) => (
        <span key={c.href} className="crumb">
          <span aria-hidden="true">/</span>
          {i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}
        </span>
      ))}
    </nav>
  );
}

export default function PageHero({
  crumbs,
  eyebrow,
  title,
  sub,
  icon,
  children,
  visual,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  icon?: IconName;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className={`hero page-hero${visual ? " has-visual" : ""}`} aria-labelledby="page-title">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs.map((c) => ({ name: c.name, path: c.href }))])} />
      <div className="hero-bg" aria-hidden="true">
        <i className="blob b1" />
        <i className="blob b2" />
        <i className="gridlines" />
        <BrandRibbon className="hero-ribbon" />
      </div>
      <div className="wrap">
        <Breadcrumbs crumbs={crumbs} />
        <div className={visual ? "hero-split" : undefined}>
        <div className="page-hero-body">
          {icon && (
            <span className="icon-box lime big" data-enter>
              <Icon name={icon} size={30} />
            </span>
          )}
          {eyebrow && (
            <p className="eyebrow" data-enter style={d(0.04)}>
              {eyebrow}
            </p>
          )}
          <h1 id="page-title" data-enter style={d(0.08)}>
            {title}
          </h1>
          {sub && (
            <p className="hero-sub" data-enter style={d(0.14)}>
              {sub}
            </p>
          )}
          {children && (
            <div className="hero-cta" data-enter style={d(0.2)}>
              {children}
            </div>
          )}
        </div>
        {visual && <div className="hero-visual-slot" data-enter style={d(0.12)}>{visual}</div>}
        </div>
      </div>
    </section>
  );
}
