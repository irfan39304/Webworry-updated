"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { getBrandColor } from "@/lib/brandColors";
import { enquiryText, parseContact } from "@/lib/enquiry";
import { planLabels } from "@/lib/packages";
import { clearQuote, QUOTE_EVENT, readQuote, useQuote, type QuoteHint } from "@/lib/quote";
import { site, whatsappLink } from "@/lib/site";
import { track } from "@/lib/track";

type Status = "idle" | "sending" | "success" | "handoff" | "error";

export default function ContactForm({ designOptions }: { designOptions: { slug: string; name: string; category: string }[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastBrief = useRef("");
  const lastBusiness = useRef("");
  const color = getBrandColor(useQuote().color);
  const openedAt = useRef(0); // spam check: real people take more than a few seconds
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [handoff, setHandoff] = useState("");
  const [picks, setPicks] = useState({ plan: planLabels.starter, design: "" });

  // The package and theme sit in a closed "change" panel, so say in words what is chosen.
  const syncPicks = () => {
    const form = formRef.current;
    if (!form) return;
    const text = (name: string) => (form.elements.namedItem(name) as HTMLSelectElement).selectedOptions[0];
    setPicks({ plan: text("plan")?.text ?? "", design: text("design")?.value ? text("design").text : "" });
  };

  // Fill in what the visitor already picked: from this page, an earlier page, or a link like /contact?plan=business&design=savor
  useEffect(() => {
    openedAt.current = Date.now();
    const apply = (hint: QuoteHint) => {
      const form = formRef.current;
      if (!form) return;
      const setSelect = (name: string, value?: string) => {
        const el = form.elements.namedItem(name) as HTMLSelectElement | null;
        if (el && value && Array.from(el.options).some((o) => o.value === value)) el.value = value;
      };
      setSelect("plan", hint.plan);
      setSelect("design", hint.design);
      syncPicks();
      const biz = form.elements.namedItem("business") as HTMLInputElement | null;
      if (biz && hint.business !== undefined && (!biz.value.trim() || biz.value === lastBusiness.current)) {
        biz.value = hint.business;
        lastBusiness.current = hint.business;
      }
      const box = form.elements.namedItem("message") as HTMLTextAreaElement | null;
      // Never overwrite something the visitor typed.
      if (box && hint.brief && (!box.value.trim() || box.value === lastBrief.current)) {
        box.value = hint.brief;
        lastBrief.current = hint.brief;
      }
    };
    const q = new URLSearchParams(window.location.search);
    const fromUrl: QuoteHint = {};
    if (q.get("plan")) fromUrl.plan = q.get("plan")!;
    if (q.get("design")) fromUrl.design = q.get("design")!;
    apply({ ...readQuote(), ...fromUrl });
    const onQuote = (e: Event) => apply((e as CustomEvent<QuoteHint>).detail);
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  // Move focus to the result, so keyboard and screen-reader users know what happened.
  useEffect(() => {
    if (status !== "success" && status !== "handoff") return;
    panelRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  /** Whatever is typed or picked so far, as a ready-written message. */
  const textFrom = (form: HTMLFormElement) => {
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const design = (form.elements.namedItem("design") as HTMLSelectElement).selectedOptions[0];
    return enquiryText({
      name: data.name.trim(),
      business: data.business.trim(),
      plan: planLabels[data.plan],
      design: design?.value ? design.text : "",
      color: color?.name,
      message: data.message.trim(),
      contact: data.contact.trim(),
    });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setHandoff(textFrom(form));
    if (!parseContact(data.contact)) {
      setMessage("Please check your email address or phone number, so we can reply.");
      setStatus("error");
      (form.elements.namedItem("contact") as HTMLInputElement).focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, color: color?.id ?? "", elapsed: String(Date.now() - openedAt.current) }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };
      if (res.ok && json.ok) {
        track("generate_lead", { method: "form", plan: data.plan });
        clearQuote();
        lastBrief.current = "";
        lastBusiness.current = "";
        form.reset();
        syncPicks();
        setStatus("success");
        return;
      }
      if (json.fallback) {
        // Email isn't available. Nothing has been sent yet, so say so and hand over a ready-written message.
        setStatus("handoff");
        return;
      }
      setMessage(json.error ?? "Something went wrong. Please try again, or send it on WhatsApp instead.");
      setStatus("error");
    } catch {
      setMessage("We couldn't reach the server. Please try again, or send it on WhatsApp instead.");
      setStatus("error");
    }
  }

  const done = status === "success" || status === "handoff";

  return (
    <>
      {status === "success" && (
        <div className="form-card form-done" role="status" tabIndex={-1} ref={panelRef}>
          <span className="done-ring">
            <Icon name="check" size={30} />
          </span>
          <strong>Thanks, we&apos;ve got it!</strong>
          <p>We&apos;ll read it and reply within {site.replyTime} with a clear next step and a fixed price.</p>
          <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
            Send another inquiry
          </button>
        </div>
      )}

      {status === "handoff" && (
        <div className="form-card form-done" role="status" tabIndex={-1} ref={panelRef}>
          <span className="done-ring wa">
            <WhatsAppIcon size={28} />
          </span>
          <strong>One last step: press send</strong>
          <p>Your message is written and ready. Open it in WhatsApp or your email app, then send it.</p>
          <div className="done-actions">
            <a className="btn btn-wa btn-block" href={whatsappLink(handoff)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Send on WhatsApp
            </a>
            <a className="btn btn-ghost btn-block" href={`mailto:${site.email}?subject=${encodeURIComponent("Website inquiry")}&body=${encodeURIComponent(handoff)}`}>
              <Icon name="mail" size={18} /> Send by email
            </a>
          </div>
          <button type="button" className="link-btn" onClick={() => setStatus("idle")}>
            Back to my message
          </button>
        </div>
      )}

      {/* Hidden rather than removed, so nothing the visitor typed is lost. */}
      <form ref={formRef} className="form-card" onSubmit={onSubmit} hidden={done}>
        <div className="form-head">
          <strong>Get your free quote</strong>
          <span>One exact price in writing, within {site.replyTime}. Nothing to pay now.</span>
        </div>

        <label>
          Your name
          <input name="name" required maxLength={80} autoComplete="name" />
        </label>
        <label>
          Email or WhatsApp number
          <input name="contact" required maxLength={120} autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="Whichever you check most" />
        </label>
        <label>
          <span>Business name <i className="opt">optional</i></span>
          <input name="business" maxLength={100} autoComplete="organization" />
        </label>
        <label>
          <span>Anything we should know? <i className="opt">optional</i></span>
          <textarea name="message" rows={3} maxLength={2000} placeholder="What you do, where you are, what the website should do for you" />
        </label>

        <details className="form-more">
          <summary>
            <span>
              <b>{picks.plan}</b>
              <small>
                {picks.design ? `Theme: ${picks.design}` : "We'll help you choose a theme"}
                {color ? `, in ${color.name.toLowerCase()}` : ""}
              </small>
            </span>
            <em>Change</em>
          </summary>
          <div className="form-more-in">
            <label>
              Package
              <select name="plan" defaultValue="starter" onChange={syncPicks}>
                {Object.entries(planLabels).map(([id, label]) => (
                  <option key={id} value={id}>{label}</option>
                ))}
              </select>
            </label>
            <label>
              Theme you like
              <select name="design" defaultValue="" onChange={syncPicks}>
                <option value="">Help me choose</option>
                <option value="custom">Custom design from scratch</option>
                {designOptions.map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.name} ({o.category})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>

        <div className="hp" aria-hidden="true">
          <label>
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <button className="btn btn-lime shine form-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Get my free quote"} <Icon name="send" size={16} />
        </button>
        <a
          className="btn btn-wa btn-block form-wa"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            if (formRef.current) e.currentTarget.href = whatsappLink(textFrom(formRef.current));
          }}
        >
          <WhatsAppIcon size={18} /> Or send it on WhatsApp
        </a>

        {status === "error" && (
          <p className="form-error" role="alert">
            {message}{" "}
            <a href={whatsappLink(handoff)} target="_blank" rel="noopener noreferrer">
              Send it on WhatsApp
            </a>
          </p>
        )}
        <small className="form-note">
          <Icon name="lock" size={13} /> Your details are only used to reply to your inquiry. No spam, ever.
        </small>
      </form>
    </>
  );
}
