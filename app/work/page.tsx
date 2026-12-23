import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Devices } from "@/components/Devices";
import { QuoteLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { pageMetadata } from "@/data/metadata";
import { priceOf } from "@/data/packages";
import { concepts } from "@/data/work";

export const metadata: Metadata = pageMetadata(
  "/work",
  "Small Business Website Examples",
  "Eight small business website examples we designed: a restaurant, florist, clinic, law firm, barber, online store, startup and furniture workshop.",
);

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/work", label: "Work" }]}
        title="Eight businesses, eight different websites"
        intro="Small business website examples, as concept designs we made to show how we think. The businesses are fictional. The approach is what you’d get."
        actions={<QuoteLink>Ask about yours</QuoteLink>}
        visual={
          <div className="stack">
            <Picture name="startup-desk" alt="" priority sizes="560px" />
            <Picture
              name="store-desk"
              alt="Concept online store on a computer"
              priority
              sizes="560px"
            />
          </div>
        }
      />
      <div className="w">
        <nav className="jump" aria-label="Concepts">
          {concepts.map((item) => (
            <a key={item.slug} href={`#${item.slug}`}>
              {item.label}
            </a>
          ))}
        </nav>
        {concepts.map((item, index) => (
          <article
            key={item.slug}
            id={item.slug}
            className={index % 2 ? "case flip" : "case"}
            style={{ background: item.tint } as CSSProperties}
          >
            <div className="tx">
              <small>
                {item.business}, {item.label.toLowerCase()} concept
              </small>
              <h2>{item.title}</h2>
              <p>{item.thinking}</p>
              <p className="list">
                <b>Pages in the menu</b>
                {item.pages.join(", ")}
              </p>
              <p className="fit">
                Fits our{" "}
                <Link href="/pricing">
                  {item.package} package, {priceOf(item.package)}
                </Link>
              </p>
            </div>
            <Devices concept={item} />
          </article>
        ))}
      </div>
    </>
  );
}
