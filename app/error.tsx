"use client";

import Link from "next/link";
import { useEffect } from "react";
import { whatsappLink } from "@/lib/site";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="sec notfound">
      <div className="wrap narrow center">
        <p className="eyebrow">Something broke</p>
        <h1>That&apos;s on us, not you.</h1>
        <p className="lead">Try again. If it keeps happening, message us and we&apos;ll help you directly.</p>
        <div className="hero-cta nf-cta">
          <button type="button" className="btn btn-primary btn-lg" onClick={reset}>
            Try again
          </button>
          <a className="btn btn-ghost btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </div>
        <nav className="nf-links" aria-label="Popular pages">
          <Link href="/">Home</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
