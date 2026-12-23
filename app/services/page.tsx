import type { Metadata } from "next";
import { CheckList } from "@/components/CheckList";
import { Icon } from "@/components/Icon";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Process } from "@/components/Process";
import { pageMetadata } from "@/data/metadata";
import { serviceBySlug, serviceGroups } from "@/data/services";

export const metadata: Metadata = pageMetadata(
  "/services",
  "Website design services",
  "Business websites, online stores, booking pages, startup launches, redesigns and repairs for small businesses across the US.",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="A website that does a job for your business"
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
              <article className="srv" id={service.slug} key={service.slug}>
                <div>
                  <h3>
                    <span className="ic">
                      <Icon as={service.icon} />
                    </span>
                    {service.title}
                  </h3>
                  <p>{service.detail}</p>
                </div>
                <CheckList className="ck" items={service.points} />
                <aside>
                  <b>Good for</b>
                  {service.goodFor}
                  <br />
                  <QuoteLink
                    className="ask"
                    note={`I'm interested in: ${service.title}. `}
                  >
                    Ask about this
                  </QuoteLink>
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
