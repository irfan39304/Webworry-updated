type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** Send an event to Google Analytics. Does nothing unless NEXT_PUBLIC_GA_ID is set. */
export function track(name: string, params?: Record<string, string>) {
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}
