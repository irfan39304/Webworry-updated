import { packages } from "@/data/packages";
import { CheckList } from "./CheckList";
import { QuoteLink } from "./links";

/** Package cards and the custom quote bar. `heading` is left out on the Pricing page. */
export function Plans({ heading = true }: { heading?: boolean }) {
  return (
    <section className={heading ? "price" : "price lift"} id="packages">
      <div className="w">
        {heading && (
          <div className="hd">
            <div>
              <h2>Clear prices, before you ask</h2>
              <p className="lead">
                Choose by the number of pages you need. Domain and hosting are
                separate costs that you pay directly.
              </p>
            </div>
          </div>
        )}
        <div className="plans">
          {packages.map((plan) => {
            const middle = plan.name === "Business";
            return (
              <div key={plan.name} className={middle ? "plan mid" : "plan"}>
                {heading ? <h3>{plan.name}</h3> : <h2>{plan.name}</h2>}
                <p>{plan.summary}</p>
                <div className="amt">{plan.price}</div>
                <div className="pg">{plan.pages}</div>
                <CheckList items={plan.includes} />
                <QuoteLink
                  className={middle ? "btn" : "btn line"}
                  arrow={false}
                  package={plan.name}
                >
                  Choose {plan.name}
                </QuoteLink>
              </div>
            );
          })}
        </div>
        <div className="big">
          <div>
            <h3>Need more than 25 pages, or something custom?</h3>
            <p>
              Larger companies, bigger stores and special features get their own
              quote.
            </p>
          </div>
          <QuoteLink className="btn line" note="I need a custom quote. ">
            Request a custom quote
          </QuoteLink>
        </div>
      </div>
    </section>
  );
}
