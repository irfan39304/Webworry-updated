"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { whatsappLink } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({ designOptions }: { designOptions: { slug: string; name: string; category: string }[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const openedAt = useRef(Date.now()); // spam check: real people take more than a few seconds

  // Buttons carry data-plan / data-design to pre-select the package or design in this form.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const form = formRef.current;
      if (!form) return;
      const target = e.target as HTMLElement | null;
      const planEl = target?.closest<HTMLElement>("[data-plan]");
      const designEl = target?.closest<HTMLElement>("[data-design]");
      const plan = form.elements.namedItem("plan") as HTMLSelectElement | null;
      const design = form.elements.namedItem("design") as HTMLSelectElement | null;
      if (planEl && plan) plan.value = planEl.dataset.plan ?? "starter";
      if (designEl && design) design.value = designEl.dataset.design ?? "";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = { ...(Object.fromEntries(new FormData(form).entries()) as Record<string, string>), elapsed: String(Date.now() - openedAt.current) };
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (json.fallback) {
        const text = `Hi WebWorry! I'm ${data.name}${data.business ? ` from ${data.business}` : ""}. Package: ${data.plan}. Design: ${data.design || "not chosen yet"}.\n${data.message}\nMy email: ${data.email}`;
        window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
        setStatus("success");
        setMessage("Opening WhatsApp so you can send your inquiry instantly.");
        return;
      }
      setStatus("error");
      setMessage(json.error ?? "Something went wrong. Please try again or message us on WhatsApp.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or message us on WhatsApp.");
    }
  }

  if (status === "success") {
    return (
      <div className="form-card form-done" role="status">
        <span className="done-ring">
          <Icon name="check" size={30} />
        </span>
        <h3>Thanks, we&apos;ve got it!</h3>
        <p>{message || "We'll review your inquiry and reply with a clear next step and quote."}</p>
        <button className="btn btn-ghost" onClick={() => setStatus("idle")}>
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form-card" onSubmit={onSubmit}>
      <div className="form-head">
        <strong>Get your free quote</strong>
        <span>Fixed price. No obligation. Reply within 24 hours.</span>
      </div>

      <div className="row2">
        <label>
          Your name
          <input name="name" required maxLength={80} autoComplete="name" placeholder="Alex Morgan" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@business.com" />
        </label>
      </div>

      <div className="row2">
        <label>
          Business name
          <input name="business" maxLength={100} autoComplete="organization" placeholder="Your business" />
        </label>
        <label>
          Package
          <select name="plan" defaultValue="starter">
            <option value="starter">Starter, from $100</option>
            <option value="business">Business, from $199</option>
            <option value="growth">Growth, from $349</option>
            <option value="custom">Custom project, fixed quote</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </label>
      </div>

      <label>
        Theme you like
        <select name="design" defaultValue="">
          <option value="">Not sure yet, help me choose</option>
          <option value="custom">Custom design, made from scratch for me</option>
          {designOptions.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.name} ({o.category})
            </option>
          ))}
        </select>
      </label>

      <label>
        What do you need?
        <textarea name="message" required rows={4} maxLength={2000} placeholder="Tell us about your business and what you'd like your website to do." />
      </label>

      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="btn btn-lime shine form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send my inquiry"} <Icon name="send" size={16} />
      </button>

      {status === "error" && (
        <p className="form-error" role="alert">
          {message}
        </p>
      )}
      <small className="form-note">
        <Icon name="lock" size={13} /> Your details are only used to reply to your inquiry. No spam, ever.
      </small>
    </form>
  );
}
