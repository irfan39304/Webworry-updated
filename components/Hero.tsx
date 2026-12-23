"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { ImageName } from "@/data/images";
import { QuoteLink, WhatsAppLink } from "./links";
import { Picture } from "./Picture";

type Slide = {
  tab: string;
  hint: string;
  title: string;
  text: string;
  action: string;
  photo: ImageName;
  photoAlt: string;
  position: { desktop: string; phone: string };
  concept: ImageName;
  conceptAlt: string;
};

const slides: Slide[] = [
  {
    tab: "No website yet",
    hint: "Get your business online properly",
    title: "Look as good online as you do in person",
    text: "Webworry designs and builds websites for small businesses and startups across the US. Packages start at $100.",
    action: "Get a quote",
    photo: "hero-cafe",
    photoAlt: "A cafe owner taking an order by phone",
    position: { desktop: "36% 20%", phone: "42% 0" },
    concept: "restaurant-phone",
    conceptAlt: "Concept restaurant website on a phone",
  },
  {
    tab: "New startup",
    hint: "Launch with something to show",
    title: "Launch with a site that’s ready for customers",
    text: "Explain what you do, show the product and collect your first sign-ups, on a budget a new company can manage.",
    action: "Plan my launch",
    photo: "hero-founder",
    photoAlt: "A founder working at a shared table",
    position: { desktop: "70% 30%", phone: "100% 0" },
    concept: "startup-phone",
    conceptAlt: "Concept startup website on a phone",
  },
  {
    tab: "Existing site",
    hint: "Redesign, extend or repair it",
    title: "You’ve outgrown your old website",
    text: "We redesign, extend and repair websites you already have. Tell us what isn’t working and we’ll quote the change.",
    action: "Fix my website",
    photo: "hero-maker",
    photoAlt: "A furniture maker holding a laptop in his workshop",
    position: { desktop: "50% 30%", phone: "40% 40%" },
    concept: "furniture-phone",
    conceptAlt: "Concept furniture website on a phone",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  // The second and third photos wait until the first screen has finished loading.
  const [loadAll, setLoadAll] = useState(false);

  useEffect(() => {
    const ready = () => setLoadAll(true);
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);

  const on = (index: number) => (index === active ? "on" : undefined);

  return (
    <section className="hero">
      <div className="pics">
        {slides.map(
          (slide, index) =>
            (index === 0 || loadAll) && (
              <Picture
                key={slide.photo}
                name={slide.photo}
                alt={slide.photoAlt}
                className={on(index)}
                priority={index === 0}
                sizes="(max-width: 700px) 100vw, 61vw"
                style={
                  {
                    objectPosition: `var(--at)`,
                    "--desk": slide.position.desktop,
                    "--mp": slide.position.phone,
                  } as CSSProperties
                }
              />
            ),
        )}
      </div>
      <div className="w">
        <div className="stage">
          {slides.map((slide, index) => {
            const Title = index === 0 ? "h1" : "h2";
            return (
              <div key={slide.tab} className={`say ${on(index) ?? ""}`}>
                <Title>{slide.title}</Title>
                <p>{slide.text}</p>
                <div className="acts">
                  <QuoteLink>{slide.action}</QuoteLink>
                  <WhatsAppLink className="btn ghost">WhatsApp us</WhatsAppLink>
                </div>
              </div>
            );
          })}
        </div>
        {slides.map((slide, index) => (
          <div key={slide.concept} className={`mini ${on(index) ?? ""}`}>
            {(index === 0 || loadAll) && (
              <Picture
                name={slide.concept}
                alt={slide.conceptAlt}
                priority={index === 0}
              />
            )}
          </div>
        ))}
      </div>
      <div className="who">
        <div className="w">
          {slides.map((slide, index) => (
            <button
              key={slide.tab}
              type="button"
              className={on(index)}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <b>{slide.tab}</b>
              <span>{slide.hint}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
