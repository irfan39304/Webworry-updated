import type { Metadata } from "next";
import Link from "next/link";
import { Points } from "@/components/Points";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Process } from "@/components/Process";
import { pageMetadata } from "@/data/metadata";
import { serviceBySlug, serviceGroups } from "@/data/services";

export const metadata: Metadata = pageMetadata(
  "/services",
  "Website Design Services for Small Business",
  "Website design services for small businesses and startups: new websites, online stores, booking pages, redesigns, repairs and SEO setup, from $100.",
);

/** Keeps names like Google capitalised in the middle of a sentence. */
const lowerFirst = (title: string) =>
  title.startsWith("Google")
    ? title
    : title.charAt(0).toLowerCase() + title.slice(1);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }]}
        title="Website design services for small businesses"
        intro="Start from nothing, add what’s missing, or fix what you have. Every service is priced before the work begins."
        actions={
          <>
            <QuoteLink>Get a quote</QuoteLink>
            <WhatsAppLink className="btn ghost">WhatsApp us</WhatsAppLink>
          </>
        }
        visual={
          <div className="fan">
            <Picture
              name="florist-phone"
              alt="Concept florist website on a phone"
              priority
            />
            <Picture
              name="store-phone"
              alt="Concept online store on a phone"
              priority
            />
            <Picture
              name="clinic-phone"
              alt="Concept clinic website on a phone"
              priority
            />
          </div>
        }
      />
      <div className="w">
        {serviceGroups.map((group) => (
          <section className="group" key={group.title}>
            <h2>{group.title}</h2>
            {group.slugs.map(serviceBySlug).map((service) => (
              <article className="srv" key={service.slug}>
                <div>
                  <h3>
                    <Link href={`/services/${service.slug}`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.intro}</p>
                </div>
                <Points items={service.points} />
                <aside>
                  <b>Good for</b>
                  {service.goodFor}
                  <br />
                  <Link className="ask" href={`/services/${service.slug}`}>
                    More about {lowerFirst(service.title)}
                  </Link>
                </aside>
              </article>
            ))}
          </section>
        ))}
      </div>
      <Process />
    </>
  );
}
