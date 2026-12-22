/** One "how do we reach you" box: people type whichever they use, an email address or a phone / WhatsApp number. */
export function parseContact(value: string): { email?: string; phone?: string } | null {
  const v = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { email: v };
  const digits = v.replace(/\D/g, "").length;
  return /^[+\d\s().-]+$/.test(v) && digits >= 7 && digits <= 15 ? { phone: v } : null;
}

export type Enquiry = { name?: string; business?: string; plan?: string; design?: string; color?: string; message?: string; contact?: string };

/** The ready-written WhatsApp or email message. Says only what the visitor has told us; works with nothing filled in. */
export function enquiryText({ name, business, plan, design, color, message, contact }: Enquiry) {
  const who = [name && `I'm ${name}`, business && (name ? `from ${business}` : `My business is ${business}`)].filter(Boolean).join(" ");
  const picks = [plan && `Package: ${plan}`, design && `Theme: ${design}`, color && `Color: ${color}`].filter(Boolean);
  return [
    `Hi WebWorry! ${who ? `${who}. ` : ""}I'd like a free quote for a website.`,
    ...(picks.length ? ["", ...picks] : []),
    ...(message ? ["", message] : []),
    ...(contact ? ["", `Reach me at: ${contact}`] : []),
  ].join("\n");
}
