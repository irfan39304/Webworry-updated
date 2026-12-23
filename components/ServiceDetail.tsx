import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Points } from "@/components/Points";
import { serviceBySlug } from "@/data/services";
import { serviceData } from "@/data/structured";
import { concepts } from "@/data/work";

/** A full service page. The first concept leads the page, the rest are examples. */
export function ServiceDetail({ slug }: { slug: string }) {
  const service = serviceBySlug(slug);
  const [main, ...examples] = service.concepts.map((name) =>
    concepts.find((item) => item.slug === name)!,
  );

  return (
    <>
      <JsonLd data={serviceData(service)} />
      <PageHero
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${service.slug}`, label: service.title },
        ]}
        title={service.headline}
        intro={service.intro}
        actions={
          <>
            <QuoteLink note={`I'm interested in: ${service.title}. `}>
              Get a quote
            </QuoteLink>
            <WhatsAppLink className="btn ghost">WhatsApp us</WhatsAppLink>
          </>
        }
        visual={
          <div className="shot">
            <Picture
              name={`${main.slug}-desk`}
              alt={`Concept ${main.label.toLowerCase()} website on a computer`}
              priority
              sizes="(max-width: 700px) 100vw, 640px"
            />
          </div>
        }
      />

      <section className="detail">
        <div className="w">
          <div className="g">
            <aside>
              <h2>What you get</h2>
              <Points items={service.points} />
              <h3>Price</h3>
              <p>{service.price}</p>
              <Link href="/pricing">Compare the packages</Link>
              <h3>Good for</h3>
              <p>{service.goodFor}</p>
            </aside>
            <div>
              {service.sections.map((section) => (
                <div key={section.title}>
                  <h2>{section.title}</h2>
                  <p>{section.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="eg">
        <div className="w">
          <h2>How it could look</h2>
          <ul>
            {examples.map((item) => (
              <li key={item.slug}>
                <Link href={`/work#${item.slug}`}>
                  <Picture
                    name={`${item.slug}-desk`}
                    alt={`Concept ${item.label.toLowerCase()} website for ${item.business}`}
                    sizes="(max-width: 700px) 100vw, 620px"
                  />
                  <h3>{item.title}</h3>
                </Link>
                <p>{item.summary}</p>
              </li>
            ))}
          </ul>
          <p className="note">
            Concept designs by WebWorry. The businesses are fictional.
          </p>
        </div>
      </section>

      <FaqSection title="Good questions to ask" items={service.faqs} />

      <section className="rel">
        <div className="w">
          <h2>Often needed together</h2>
          <ul>
            {service.related.map(serviceBySlug).map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`}>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
