import type { Metadata } from "next";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Trades } from "@/components/Trades";
import { Why } from "@/components/Why";
import { pageMetadata } from "@/data/metadata";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About WebWorry, Small Business Web Designers",
  "WebWorry makes websites for small businesses and startups across the US that need a proper website without an agency-sized bill.",
);

const principles = [
  {
    title: "Say the price first",
    text: "Our packages are on the website for anyone to read. If your project needs something different, you get the figure before we start.",
  },
  {
    title: "Design for your customers",
    text: "A clinic and a barber shop shouldn’t look alike. We start with what your customers need to know, then design around it.",
  },
  {
    title: "Take the phone seriously",
    text: "Many of your customers will only ever see your website on a phone, so that version is designed with the same care.",
  },
  {
    title: "Keep it in plain words",
    text: "You shouldn’t need to know how websites work to get one. We’ll explain what we need and why, without the jargon.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "About" }]}
        title="We make websites for people busy running a business"
        intro="WebWorry designs and builds websites for small businesses and startups across the US, and for clients anywhere else who like how we work."
        actions={
          <>
            <QuoteLink>Get a quote</QuoteLink>
            <WhatsAppLink className="btn ghost">WhatsApp us</WhatsAppLink>
          </>
        }
        photo={
          <Picture
            name="about"
            alt="Two people looking at a laptop together at a desk"
            priority
            sizes="(max-width: 700px) 100vw, 54vw"
          />
        }
      />
      <section className="say2">
        <div className="w">
          <div className="g">
            <h2>
              Good businesses get missed because nobody can find them online
            </h2>
            <div>
              <p>
                The restaurant with the best food on the block, the lawyer
                everyone recommends, the florist who has done every wedding in
                town. Plenty of them have no website, or one they’re embarrassed
                to share.
              </p>
              <p>
                Usually it isn’t for lack of trying. Agencies quote more than a
                small shop can spend, and do-it-yourself builders need evenings
                that owners don’t have.
              </p>
              <p>
                So we keep it simple: three fixed packages, a website designed
                around your business, and a direct line on WhatsApp. Larger
                companies and people who already have a website are welcome too.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="val">
        <div className="w">
          <h2>How we like to work</h2>
          <ul>
            {principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Why />
      <Trades />
    </>
  );
}
