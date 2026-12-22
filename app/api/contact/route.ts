import { NextResponse } from "next/server";
import { site } from "@/lib/site";
import { designs } from "@/lib/designs";
import { parseContact } from "@/lib/enquiry";
import { planLabels } from "@/lib/packages";
import { getBrandColor } from "@/lib/brandColors";

export const runtime = "nodejs";

// Light in-memory rate limit. On Vercel it only counts per server instance, so the time and link checks below do most of the spam filtering. Swap for Upstash/Redis if spam gets through.
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bot checks (pretend success so bots move on): a filled honeypot, or a form sent within 3 seconds of opening.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });
  const elapsed = Number(clean(body.elapsed, 12));
  if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 3000) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const contact = parseContact(oneLine(clean(body.contact, 120)));
  const business = clean(body.business, 100);
  const plan = planLabels[clean(body.plan, 20)] ?? "Not specified";
  const message = clean(body.message, 2000);
  const designSlug = clean(body.design, 40);
  const design = designs.find((d) => d.slug === designSlug);
  const designLabel = design ? `${design.name} (${design.category})` : designSlug === "custom" ? "Custom design (from scratch)" : "Not chosen yet";

  const color = getBrandColor(clean(body.color, 20))?.name ?? "Not chosen";

  if (!name || !contact) {
    return NextResponse.json({ ok: false, error: "Please add your name and an email address or phone number." }, { status: 400 });
  }

  // Link-stuffed messages are almost always spam.
  if ((message.match(/https?:\/\/|www\./gi) ?? []).length > 3) {
    return NextResponse.json({ ok: false, error: "Please send fewer links, or message us on WhatsApp." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  const entry = hits.get(ip);
  if (entry && entry.reset > now) {
    if (entry.count >= MAX_PER_WINDOW) {
      return NextResponse.json({ ok: false, error: "Too many inquiries. Please try again in a few minutes." }, { status: 429 });
    }
    entry.count += 1;
  } else {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Not configured yet: tell the client to fall back to WhatsApp so the lead isn't lost.
    return NextResponse.json({ ok: false, fallback: true }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "WebWorry Website <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        ...(contact.email ? { reply_to: contact.email } : {}),
        subject: oneLine(`New website inquiry — ${business || name} (${plan})`),
        text: `Name: ${name}\n${contact.email ? "Email" : "Phone / WhatsApp"}: ${contact.email ?? contact.phone}\nBusiness: ${business || "-"}\nPackage: ${plan}\nDesign: ${designLabel}\nColor: ${color}\n\nMessage:\n${message || "-"}`,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact email failed:", err);
    return NextResponse.json({ ok: false, fallback: true }, { status: 502 });
  }
}
