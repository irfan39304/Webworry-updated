import { QuoteLink, WhatsAppLink } from "./links";

/** WhatsApp and quote buttons that stay at the bottom of the screen on phones. */
export function Dock() {
  return (
    <div className="dock">
      <WhatsAppLink className="btn line">WhatsApp</WhatsAppLink>
      <QuoteLink arrow={false}>Get a quote</QuoteLink>
    </div>
  );
}
