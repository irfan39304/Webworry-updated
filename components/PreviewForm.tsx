"use client";

import { useId } from "react";
import { brandColors } from "@/lib/brandColors";
import { MAX_BUSINESS, saveQuote, useQuote } from "@/lib/quote";
import { track } from "@/lib/track";
import { Icon } from "./Icon";

/** "Try it with your business": the name and colour show up in every theme preview straight away. */
export default function PreviewForm() {
  const id = useId();
  const { business = "", color = "" } = useQuote();
  return (
    <div className="pv" role="group" aria-label="Try the themes with your own business">
      <label className="pv-name">
        <span>Your business name</span>
        <input
          type="text"
          value={business}
          maxLength={MAX_BUSINESS}
          autoComplete="organization"
          placeholder="Type it and watch the preview"
          onChange={(e) => saveQuote({ business: e.target.value })}
          onBlur={() => business.trim() && track("preview_name")}
        />
      </label>
      <fieldset className="pv-colors">
        <legend>Your color</legend>
        <label className="pv-own" title="The theme's own colors">
          <input type="radio" name={id} checked={!color} onChange={() => saveQuote({ color: "" })} />
          <span>Theme&apos;s own</span>
        </label>
        {brandColors.map((c) => (
          <label key={c.id} title={c.name} className="pv-dot" style={{ "--c": c.hex, "--ci": c.ink } as React.CSSProperties}>
            <input type="radio" name={id} checked={color === c.id} onChange={() => saveQuote({ color: c.id })} />
            <span><Icon name="check" size={16} /></span>
            <span className="sr-only">{c.name}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
