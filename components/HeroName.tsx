"use client";

import type { FormEvent } from "react";
import { MAX_BUSINESS, saveQuote, useQuote } from "@/lib/quote";
import { track } from "@/lib/track";
import { Icon } from "./Icon";

/** The main action in the home hero: type a business name, then see it on real themes further down the page. */
export default function HeroName() {
  const { business = "" } = useQuote();
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    track("preview_name");
    document.getElementById("preview")?.scrollIntoView();
  };
  return (
    <form className="hn" onSubmit={onSubmit}>
      <label htmlFor="hero-name">Your business name</label>
      <div className="hn-row">
        <input
          id="hero-name"
          type="text"
          value={business}
          maxLength={MAX_BUSINESS}
          autoComplete="organization"
          placeholder="Your business name"
          onChange={(e) => saveQuote({ business: e.target.value })}
        />
        <button className="btn btn-lime btn-lg" type="submit">
          See my website <Icon name="chevron" size={18} />
        </button>
      </div>
    </form>
  );
}
