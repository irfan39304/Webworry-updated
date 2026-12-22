import { useSyncExternalStore } from "react";

/**
 * Remembers what a visitor picked (business name, colour, package, theme, price-builder choices) so the theme previews
 * and the quote form can use it on every page. Kept in sessionStorage: it never leaves the browser until they send the form.
 */
export type QuoteHint = { plan?: string; design?: string; brief?: string; business?: string; color?: string };

const KEY = "ww-quote";
export const QUOTE_EVENT = "ww:quote";
export const MAX_BUSINESS = 40;

const EMPTY: QuoteHint = {};
let current: QuoteHint | null = null;

function load(): QuoteHint {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as unknown;
    return v && typeof v === "object" ? (v as QuoteHint) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function set(next: QuoteHint) {
  current = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: it still works until the page is reloaded */
  }
  window.dispatchEvent(new CustomEvent<QuoteHint>(QUOTE_EVENT, { detail: next }));
}

export const readQuote = (): QuoteHint => (current ??= load());
export const saveQuote = (hint: QuoteHint) => set({ ...readQuote(), ...hint });

/** After a sent form: forget the request, but keep the name and colour so the previews don't change back. */
export function clearQuote() {
  const { business, color } = readQuote();
  set({ business, color });
}

const subscribe = (fn: () => void) => {
  window.addEventListener(QUOTE_EVENT, fn);
  return () => window.removeEventListener(QUOTE_EVENT, fn);
};
export const useQuote = () => useSyncExternalStore(subscribe, readQuote, () => EMPTY);
