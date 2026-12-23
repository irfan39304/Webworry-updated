import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Icon } from "./Icon";
import { QuoteLink } from "./links";

export function ServiceCards() {
  return (
    <section className="svc" id="services">
      <div className="w">
        <div className="hd">
          <div>
            <h2>What we can build for you</h2>
          </div>
          <QuoteLink className="btn line">Not sure? Ask us</QuoteLink>
        </div>
        <ul>
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services#${service.slug}`}>
                <span className="ic">
                  <Icon as={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <span className="ask">
                  See details <Icon as={ArrowUpRight} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
