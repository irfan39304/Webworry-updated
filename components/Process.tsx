import { Picture } from "./Picture";

export function Process() {
  return (
    <section className="how" id="process">
      <div className="w">
        <div className="hd">
          <div>
            <h2>From first message to finished website</h2>
          </div>
        </div>
        <ol className="steps">
          <li>
            <figure>
              <Picture
                name="faq"
                alt="A florist typing on a laptop at her workbench"
                sizes="320px"
              />
            </figure>
            <h3>Tell us about it</h3>
            <p>
              Send the form or a WhatsApp message. A few sentences is enough.
            </p>
          </li>
          <li>
            <figure>
              <Picture
                name="planning"
                alt="Hands on a laptop beside printed plans"
                sizes="320px"
              />
            </figure>
            <h3>Agree the plan</h3>
            <p>
              We list the pages, confirm the price and tell you what we need
              from you.
            </p>
          </li>
          <li>
            <figure>
              <Picture
                className="full"
                name="florist-desk"
                alt="The flower shop design on a computer"
                sizes="480px"
              />
            </figure>
            <h3>See it take shape</h3>
            <p>
              We design and build it. You look it over and tell us what to
              change.
            </p>
          </li>
          <li>
            <figure className="deep">
              <Picture
                className="live"
                name="florist-phone"
                alt="The finished flower shop website on a phone"
              />
            </figure>
            <h3>Go live</h3>
            <p>
              We connect your domain and hosting, test it on phones and
              computers, and launch.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
