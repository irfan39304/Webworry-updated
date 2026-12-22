/**
 * Remembers what a visitor picked (package, theme, price-builder choices) so the quote form can fill it in,
 * even when the form is on another page. Kept in sessionStorage: it never leaves the browser until they send the form.
 */
export type QuoteHint = { plan?: string; design?: string; brief?: string };

const KEY = "ww-quote";
export const QUOTE_EVENT = "ww:quote";

export function readQuote(): QuoteHint {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as QuoteHint;
  } catch {
    return {};
  }
}

export function saveQuote(hint: QuoteHint) {
  const next = { ...readQuote(), ...hint };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: the event below still updates a form on this page */
  }
  window.dispatchEvent(new CustomEvent<QuoteHint>(QUOTE_EVENT, { detail: next }));
}

export function clearQuote() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
