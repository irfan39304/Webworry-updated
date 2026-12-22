import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="sec notfound">
      <div className="wrap narrow center">
        <p className="eyebrow">404</p>
        <h1>This page wandered off.</h1>
        <p className="lead">But your website doesn&apos;t have to. Let&apos;s get your business online.</p>
        <div className="hero-cta nf-cta">
          <Link className="btn btn-primary btn-lg" href="/">
            Back to home
          </Link>
          <Link className="btn btn-ghost btn-lg" href="/contact">
            Contact us
          </Link>
        </div>
        <nav className="nf-links" aria-label="Popular pages">
          <Link href="/designs">Website themes</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/free-website-checker">Free website checker</Link>
          <Link href="/blog">Guides</Link>
        </nav>
      </div>
    </section>
  );
}
