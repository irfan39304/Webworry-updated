import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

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
  meta,
  title,
  sub,
  children,
  visual,
}: {
  crumbs: Crumb[];
  /** small line above the title, only for facts such as a date */
  meta?: string;
  title: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className={`page-hero${visual ? " has-visual" : ""}`} aria-labelledby="page-title">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs.map((c) => ({ name: c.name, path: c.href }))])} />
      <div className="wrap">
        <Breadcrumbs crumbs={crumbs} />
        <div className={visual ? "hero-split" : undefined}>
        <div className="page-hero-body">
          {meta && <p className="ph-meta">{meta}</p>}
          <h1 id="page-title">
            {title}
          </h1>
          {sub && (
            <p className="hero-sub">
              {sub}
            </p>
          )}
          {children && (
            <div className="hero-cta">
              {children}
            </div>
          )}
        </div>
        {visual && <div className="hero-visual-slot">{visual}</div>}
        </div>
      </div>
    </section>
  );
}
