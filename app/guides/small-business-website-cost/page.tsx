import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { costGuide } from "@/data/guides";
import { pageMetadata } from "@/data/metadata";
import { packages } from "@/data/packages";
import { guideData } from "@/data/structured";

const path = `/guides/${costGuide.slug}`;

export const metadata: Metadata = pageMetadata(
  path,
  costGuide.seoTitle,
  costGuide.description,
);

const sources = [
  {
    href: "https://www.webfx.com/blog/web-design/how-much-does-a-website-cost/",
    label: "WebFX, How much does a website cost?",
  },
  {
    href: "https://www.business.com/articles/how-much-does-building-a-website-cost/",
    label: "Business.com, How much does building a website cost?",
  },
];

export default function CostGuidePage() {
  return (
    <>
      <JsonLd data={guideData(costGuide)} />
      <PageHero
        crumbs={[{ href: path, label: "Website cost guide" }]}
        title={costGuide.title}
        intro="Anywhere from almost nothing to tens of thousands of dollars. Here is what sits behind the numbers, and how to tell which one applies to you."
      />
      <article className="w guidewrap">
        <div className="text guide">
          <p>
            <small>
              By WebWorry. Updated{" "}
              <time dateTime={costGuide.updated}>
                {new Date(costGuide.updated).toLocaleDateString("en-US", {
                  dateStyle: "long",
                  timeZone: "UTC",
                })}
              </time>
            </small>
          </p>

          <h2>The short answer</h2>
          <p>
            Published 2026 estimates put a professionally designed website at
            $500 to $10,000 or more with a freelancer, and $3,000 to $30,000 or
            more with an agency. Building it yourself costs far less money and a
            lot more of your time. Our own packages sit below those ranges: $100
            for 3 to 5 pages, $249 for 10 to 12, and $499 for up to 25.
          </p>

          <h2>Typical prices by route</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Route</th>
                <th scope="col">Typical cost</th>
                <th scope="col">Suits you if</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Website builder</th>
                <td>$0 to $200 a month</td>
                <td>You have time and enjoy doing it yourself</td>
              </tr>
              <tr>
                <th scope="row">Freelancer</th>
                <td>$500 to $10,000+</td>
                <td>You want one person to work with</td>
              </tr>
              <tr>
                <th scope="row">Agency</th>
                <td>$3,000 to $30,000+</td>
                <td>You need strategy, branding or custom software</td>
              </tr>
              <tr>
                <th scope="row">WebWorry packages</th>
                <td>
                  {packages[0].price} to {packages[2].price}
                </td>
                <td>You need up to 25 pages at a fixed price</td>
              </tr>
            </tbody>
          </table>

          <h2>What makes the price go up</h2>
          <p>
            <b>Number of pages.</b> Each page has to be planned, written and
            designed. It is the simplest way to compare quotes, which is why our{" "}
            <Link href="/pricing">website design packages</Link> are priced by
            it.
          </p>
          <p>
            <b>Selling online.</b> Product pages, a cart, payments and delivery
            rules all add work. See what goes into an{" "}
            <Link href="/services/ecommerce-website-design">online store</Link>.
          </p>
          <p>
            <b>Bookings and connected systems.</b> A request form is simple. A
            live calendar that talks to other software is not.
          </p>
          <p>
            <b>Text and photos.</b> If you have them ready, you save money. If
            someone has to write and photograph everything, expect that in the
            quote.
          </p>

          <h2>Costs that come on top</h2>
          <p>
            <b>Domain.</b> Your web address. Guides quote $1 to $12 a year for
            ordinary names. The first year is often discounted, so check the
            renewal price before you buy.
          </p>
          <p>
            <b>Hosting.</b> The service that keeps the site online. Prices start
            at a few dollars a month for a small website and rise with traffic
            and features.
          </p>
          <p>
            <b>Upkeep.</b> New prices, new photos, small fixes. Some companies
            charge a monthly fee. We quote{" "}
            <Link href="/services/website-repairs-and-updates">
              updates and repairs
            </Link>{" "}
            per job.
          </p>
          <p>
            With us, the domain and hosting are paid by you directly and aren’t
            part of the package price.
          </p>

          <h2>Questions to ask before you pay anyone</h2>
          <ul>
            <li>
              How many pages are included, and what does an extra page cost?
            </li>
            <li>Is the domain registered in my name?</li>
            <li>What will I pay each year after launch?</li>
            <li>Is the phone version designed, or just squeezed to fit?</li>
            <li>Who owns the text, photos and design when we’re finished?</li>
            <li>What happens if I want to move the site somewhere else?</li>
          </ul>

          <h2>How to spend less</h2>
          <p>
            Start with the pages customers need: home, services, about and
            contact. Write a rough version of the text yourself, choose your ten
            best photos, and leave the nice-to-haves until the site is earning
            its keep. If you already have a website, a{" "}
            <Link href="/services/website-redesign">redesign</Link> or a few
            repairs may be cheaper than starting again.
          </p>

          <h2>Sources</h2>
          <ul>
            {sources.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p>
            <small>
              Figures checked in December 2026. Prices vary by location and
              project, so treat them as a guide.
            </small>
          </p>
        </div>
        <aside>
          <h2>Our prices</h2>
          <ul>
            {packages.map((item) => (
              <li key={item.name}>
                <b>{item.price}</b>
                <span>
                  {item.name}, {item.pages.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
          <p>Bigger projects get their own quote.</p>
          <QuoteLink>Get a quote</QuoteLink>
          <WhatsAppLink className="btn line">Ask on WhatsApp</WhatsAppLink>
        </aside>
      </article>
    </>
  );
}
