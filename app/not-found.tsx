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
        <Link className="btn btn-lime btn-lg" href="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
