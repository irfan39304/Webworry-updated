import { Minus } from "lucide-react";
import { CheckList } from "./CheckList";
import { Icon } from "./Icon";
import { QuoteLink } from "./links";

const usual = [
  "Agency quotes out of reach",
  "A template you finish yourself",
  "Price revealed after a sales call",
  "Phone version left to chance",
];

const withUs = [
  "Packages from $100 to $499",
  "Designed and built for you",
  "Prices listed on this website",
  "Every page designed for phones too",
  "A direct WhatsApp line to us",
];

const facts = [
  { value: "$100", label: "where our website packages start" },
  { value: "3 to 25", label: "pages, across three fixed packages" },
  { value: "1 price", label: "agreed with you before work begins" },
  { value: "Phone first", label: "every page designed for small screens too" },
];

export function Why() {
  return (
    <section className="why">
      <div className="w">
        <div className="g">
          <div>
            <h2>A small budget shouldn’t get you a second-rate website</h2>
            <p className="lead">
              Most small businesses are offered two choices: an agency they
              can’t afford, or a template they have to finish themselves. We set
              Webworry up as the third.
            </p>
            <QuoteLink>Get a quote</QuoteLink>
          </div>
          <div className="cmp">
            <div className="a">
              <h3>The usual choice</h3>
              <ul>
                {usual.map((item) => (
                  <li key={item}>
                    <Icon as={Minus} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="b">
              <h3>With Webworry</h3>
              <CheckList items={withUs} />
            </div>
          </div>
        </div>
        <dl className="nums">
          {facts.map((fact) => (
            <div key={fact.value}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
