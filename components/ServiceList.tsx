import Link from "next/link";
import { services } from "@/data/services";
import { QuoteLink } from "./links";
import { Picture } from "./Picture";

export function ServiceList() {
  return (
    <section className="svc" id="services">
      <div className="w">
        <div className="side">
          <h2>What we can build for you</h2>
          <Picture
            name="maker"
            alt="A furniture maker using a laptop at her workbench"
            sizes="(max-width: 940px) 100vw, 480px"
          />
          <QuoteLink className="btn line">Not sure? Ask us</QuoteLink>
        </div>
        <ul>
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`}>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
