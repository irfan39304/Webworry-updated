"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ArrowRight } from "lucide-react";
import type { ImageName } from "@/data/images";
import { priceOf } from "@/data/packages";
import { concepts } from "@/data/work";
import { CheckList } from "./CheckList";
import { Devices, LAPTOP_SIZES } from "./Devices";
import { Icon } from "./Icon";
import { imageSources } from "./Picture";

const preload = (name: ImageName) => {
  const { src, sizes = "", srcSet = "" } = imageSources(name, LAPTOP_SIZES);
  const image = new Image();
  image.sizes = sizes;
  image.srcset = srcSet;
  image.src = src;
  return image.decode().catch(() => {});
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function WorkTabs() {
  const [active, setActive] = useState(0);
  // The picture changes a moment after the text, once the new images are ready.
  const [pictured, setPictured] = useState(0);
  const latest = useRef(0);
  const list = useRef<HTMLDivElement>(null);
  const concept = concepts[active];

  const choose = async (index: number) => {
    const tab = list.current?.children[index] as HTMLElement | undefined;
    tab?.focus({ preventScroll: true });
    list.current?.scrollTo({
      left: (tab?.offsetLeft ?? 0) - list.current.offsetLeft - 60,
      behavior: "smooth",
    });
    latest.current = index;
    setActive(index);
    const { slug } = concepts[index];
    await Promise.all([
      preload(`${slug}-desk`),
      preload(`${slug}-phone`),
      wait(240),
    ]);
    if (latest.current === index) setPictured(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    choose((active + step + concepts.length) % concepts.length);
  };

  return (
    <section className="work" id="work">
      <div className="w">
        <div className="hd">
          <div>
            <h2>Every business sells differently. Its website should too.</h2>
            <p className="lead">
              Pick a business to see how we’d approach it, on a computer and on
              a phone.
            </p>
          </div>
          <Link className="btn line" href="/work">
            See all concepts <Icon as={ArrowRight} className="go" />
          </Link>
        </div>
        <div
          className="tabs"
          role="tablist"
          aria-label="Type of business"
          ref={list}
          onKeyDown={onKeyDown}
        >
          {concepts.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              id={`tab-${item.slug}`}
              aria-controls="work-panel"
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => choose(index)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div
          className="show"
          role="tabpanel"
          id="work-panel"
          aria-labelledby={`tab-${concept.slug}`}
          style={{ "--bg": concept.tint } as CSSProperties}
        >
          <div className="tx">
            <h3>{concept.title}</h3>
            <p>{concept.summary}</p>
            <CheckList className="ck" items={concept.points} />
            <p className="fit">
              A site like this fits our{" "}
              <Link href="/pricing">
                {concept.package} package, {priceOf(concept.package)}
              </Link>
            </p>
          </div>
          <Devices concept={concepts[pictured]} fading={pictured !== active} />
        </div>
        <ConceptNote />
      </div>
    </section>
  );
}

export function ConceptNote() {
  return (
    <p className="note">
      These are concept designs made by Webworry to show our approach. The
      businesses are fictional.
    </p>
  );
}
