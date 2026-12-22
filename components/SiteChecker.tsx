"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";
import { CAT_INFO, CATS, type Cat, type Check, type Report } from "@/lib/audit/types";
import { site } from "@/lib/site";

/**
 * Free website audit. Our server (/api/check) opens the page and runs ~70 checks; this component shows
 * the detailed report: grade, category scores, priorities, Google & social previews, speed breakdown,
 * every check with the fix, tech stack, security, content and lead-generation details. Printable as PDF.
 */

const STEPS = [
  "Opening your website",
  "Measuring server speed and page weight",
  "Checking every image, script and stylesheet",
  "Testing links for errors",
  "Checking SEO, sitemap and Google setup",
  "Checking SSL certificate and security headers",
  "Checking mobile, accessibility and content",
  "Writing your report",
];

const CAT_ICON: Record<Cat, IconName> = { speed: "zap", seo: "search", mobile: "smartphone", security: "shield", business: "phone", content: "file" };

const tone = (s: number) => (s >= 90 ? "good" : s >= 50 ? "ok" : "bad");
const kb = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const sec = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const shortUrl = (u: string) => {
  try {
    const x = new URL(u);
    const p = x.pathname.length > 40 ? `…${x.pathname.slice(-38)}` : x.pathname;
    return x.hostname.replace(/^www\./, "") + p;
  } catch {
    return u;
  }
};

function normalise(raw: string): string | null {
  let v = raw.trim();
  if (!v) return null;
  if (!/^https?:\/\//i.test(v)) v = `https://${v}`;
  try {
    const u = new URL(v);
    if (!u.hostname.includes(".") || ["localhost", "127.0.0.1"].includes(u.hostname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function Gauge({ score, label, size = 108, href }: { score: number; label?: string; size?: number; href?: string }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const inner = (
    <>
      <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: size, height: size }}>
        <circle cx="50" cy="50" r={r} className="g-track" />
        <circle cx="50" cy="50" r={r} className="g-bar" strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} />
      </svg>
      <b style={{ height: size }}>{score}</b>
      {label && <span>{label}</span>}
    </>
  );
  return href ? (
    <a className={`gauge ${tone(score)}`} href={href} aria-label={`${label}: ${score} out of 100`}>
      {inner}
    </a>
  ) : (
    <div className={`gauge ${tone(score)}`}>{inner}</div>
  );
}

const STATUS_LABEL = { pass: "Passed", warn: "Needs work", fail: "Problem", info: "Info" } as const;

function CheckRow({ c, open, onToggle }: { c: Check; open: boolean; onToggle: () => void }) {
  return (
    <li className={`ar-check ${c.status}${open ? " open" : ""}`}>
      <button type="button" className="ar-check-head" onClick={onToggle} aria-expanded={open}>
        <span className="ar-dot" aria-hidden="true">
          {c.status === "pass" ? <Icon name="check" size={13} /> : c.status === "info" ? <Icon name="info" size={13} /> : c.status === "warn" ? "!" : <Icon name="close" size={13} />}
        </span>
        <span className="ar-check-t">
          <b>{c.title}</b>
          <span>{c.found}</span>
        </span>
        <span className="ar-tags">
          <em className={`ar-status ${c.status}`}>{STATUS_LABEL[c.status]}</em>
          {c.status !== "pass" && c.status !== "info" && <em className={`ar-impact ${c.impact}`}>{c.impact} impact</em>}
        </span>
        <Icon name="chevron" size={16} />
      </button>
      {open && (
        <div className="ar-check-body">
          <p>
            <b>Why it matters:</b> {c.why}
          </p>
          {c.fix && (
            <p className="ar-fix">
              <b>How to fix:</b> {c.fix}
            </p>
          )}
          {c.items && (
            <ul className="ar-items">
              {c.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </li>
  );
}

export default function SiteChecker() {
  const [input, setInput] = useState("");
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [res, setRes] = useState<Report | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [onlyIssues, setOnlyIssues] = useState(true);
  const [printing, setPrinting] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const out = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "running") return;
    const t = window.setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 1800);
    return () => clearInterval(t);
  }, [state]);

  useEffect(() => () => abort.current?.abort(), []);

  // Prefill from ?url= so a report link can be shared and re-run.
  useEffect(() => {
    const u = new URLSearchParams(window.location.search).get("url");
    if (u) setInput(u);
  }, []);

  useEffect(() => {
    if (!printing) return;
    // Print only the report: the class hides the rest of the page in the print stylesheet.
    const html = document.documentElement;
    html.classList.add("print-report");
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done);
    const t = window.setTimeout(() => window.print(), 150);
    return () => {
      clearTimeout(t);
      html.classList.remove("print-report");
      window.removeEventListener("afterprint", done);
    };
  }, [printing]);

  async function run(e?: React.FormEvent) {
    e?.preventDefault();
    const url = normalise(input);
    if (!url) {
      setError("Please enter a website address, like yourbusiness.com");
      setState("error");
      return;
    }
    abort.current?.abort();
    const ctrl = new AbortController();
    abort.current = ctrl;
    const timer = window.setTimeout(() => ctrl.abort(), 75000);
    setState("running");
    setStep(0);
    setError("");
    setRes(null);
    try {
      const r = await fetch(`/api/check?url=${encodeURIComponent(url)}`, { signal: ctrl.signal });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.scores) throw new Error(j.error ?? "Something went wrong running the check. Please try again.");
      const rep = j as Report;
      setRes(rep);
      setOpen(new Set());
      setOnlyIssues(true);
      setState("done");
      const q = new URLSearchParams(window.location.search);
      q.set("url", rep.host);
      window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
      requestAnimationFrame(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      if ((err as Error).name === "AbortError" && abort.current !== ctrl) return;
      const e2 = err as Error;
      setError(
        e2.name === "AbortError"
          ? "That took too long. The site may be very slow or blocking checks. Please try again."
          : e2 instanceof TypeError || /failed to fetch|networkerror|load failed/i.test(e2.message)
            ? "We couldn't reach our checker. Please check your internet connection and try again."
            : e2.message,
      );
      setState("error");
    } finally {
      clearTimeout(timer);
    }
  }

  const priorities = useMemo(
    () =>
      res
        ? res.checks
            .filter((c) => c.status === "fail" || c.status === "warn")
            .map((c) => ({ c, rank: { high: 6, medium: 3, low: 0 }[c.impact] + (c.status === "fail" ? 2 : 0) }))
            .sort((a, b) => b.rank - a.rank)
            .slice(0, 6)
            .map((x) => x.c)
        : [],
    [res],
  );

  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const summary = res
    ? res.overall >= 90
      ? "Excellent. Your website is in great shape. A few small tweaks below could make it even better."
      : res.overall >= 75
        ? "A solid website with some clear improvements that would help you win more customers."
        : res.overall >= 55
          ? "Your website has several issues that are likely costing you visitors, rankings and inquiries."
          : "Your website has serious problems that are almost certainly losing you customers. The good news: they're all fixable."
    : "";

  return (
    <div className={`checker${printing ? " ar-printing" : ""}`}>
      <form className="ck-form no-print" onSubmit={run}>
        <label htmlFor="ck-url" className="sr-only">Your website address</label>
        <span className="ck-ic"><Icon name="globe" size={20} /></span>
        <input
          id="ck-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="yourbusiness.com"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={state === "running"}
        />
        <button className="btn btn-lime btn-lg" type="submit" disabled={state === "running"}>
          {state === "running" ? "Analyzing…" : "Check my website"} {state !== "running" && <Icon name="arrow-up-right" size={18} />}
        </button>
      </form>
      <p className="ck-note no-print">
        Free, no sign-up. A full audit with 70+ checks in about 10–20 seconds. We don&apos;t store the address you enter.
      </p>

      <div aria-live="polite">
        {state === "running" && (
          <div className="ck-run">
            <span className="ck-spin" aria-hidden="true" />
            <ol>
              {STEPS.map((s, i) => (
                <li key={s} className={i < step ? "done" : i === step ? "now" : ""}>
                  {i < step ? <Icon name="check" size={14} /> : <i />} {s}
                </li>
              ))}
            </ol>
          </div>
        )}
        {state === "error" && (
          <div className="ck-error" role="alert">
            <p><Icon name="info" size={16} /> {error}</p>
          </div>
        )}
      </div>

      {state === "done" && res && (
        <div className="ar" ref={out}>
          {/* ---------- PDF cover band (print only) ---------- */}
          <div className="ar-print-head print-only">
            <span className="aph-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.png" alt="" width={34} height={34} />
              <b>Web<i>Worry</i></b>
            </span>
            <span className="aph-t">
              <small>Free website audit</small>
              <b>{res.host}</b>
            </span>
            <span className="aph-date">{new Date(res.checkedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</span>
          </div>

          {/* ---------- Summary ---------- */}
          <div className="ar-hero" id="ar-summary">
            <div className={`ar-grade g-${res.grade}`}>
              <b>{res.grade}</b>
              <span>{res.overall}/100</span>
            </div>
            <div className="ar-hero-t">
              <small>Website audit report</small>
              <h2>{res.host}</h2>
              <p>{summary}</p>
              <ul className="ar-counts">
                <li className="fail"><b>{res.counts.fail}</b> problems</li>
                <li className="warn"><b>{res.counts.warn}</b> need work</li>
                <li className="pass"><b>{res.counts.pass}</b> passed</li>
              </ul>
              <span className="ar-meta">
                {res.counts.total} checks · {new Date(res.checkedAt).toLocaleString()} ·{" "}
                <a href={res.url} target="_blank" rel="noopener noreferrer nofollow">{shortUrl(res.url)}</a>
              </span>
            </div>
            <div className="ar-actions no-print">
              <button type="button" className="btn btn-lime" onClick={() => setPrinting(true)}>
                <Icon name="file" size={16} /> Download PDF report
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => run()}>
                <Icon name="refresh" size={16} /> Run again
              </button>
            </div>
          </div>

          <nav className="ar-nav no-print" aria-label="Report sections">
            {[["ar-priorities", "Top fixes"], ["ar-previews", "Google preview"], ["ar-speedbox", "Speed details"], ...CATS.map((c) => [`ar-${c}`, CAT_INFO[c].label]), ["ar-tech", "Tech"]].map(([id, l]) => (
              <a key={id} href={`#${id}`}>{l}</a>
            ))}
          </nav>

          <div className="ar-gauges">
            {CATS.map((c) => (
              <Gauge key={c} score={res.scores[c]} label={CAT_INFO[c].label} size={92} href={`#ar-${c}`} />
            ))}
          </div>

          {/* ---------- Priorities ---------- */}
          <section className="ar-block" id="ar-priorities">
            <h3><Icon name="target" size={20} /> Your top {priorities.length || ""} fixes</h3>
            {priorities.length ? (
              <ol className="ar-prio">
                {priorities.map((c) => (
                  <li key={c.id}>
                    <span className="ar-prio-cat">{CAT_INFO[c.cat].label} · {c.impact} impact</span>
                    <b>{c.title}</b>
                    <span>{c.found}</span>
                    {c.fix && <em><Icon name="wrench" size={13} /> {c.fix}</em>}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="ck-none">No serious problems found. Nice work.</p>
            )}
          </section>

          {/* ---------- Previews ---------- */}
          <section className="ar-block ar-previews" id="ar-previews">
            <div>
              <h3><Icon name="search" size={20} /> How you look on Google</h3>
              <div className="serp">
                <span className="serp-site">
                  <i>{res.host[0]?.toUpperCase()}</i>
                  <span>
                    <b>{res.social.site}</b>
                    <small>{res.serp.url}</small>
                  </span>
                </span>
                <span className="serp-title">{res.serp.titleCut ? `${res.serp.title.slice(0, 58)}…` : res.serp.title}</span>
                <span className="serp-desc">{res.serp.descCut ? `${res.serp.desc.slice(0, 155)}…` : res.serp.desc}</span>
              </div>
              {(res.serp.titleCut || res.serp.descCut) && <p className="ar-hint">Google cuts off long titles and descriptions, as shown.</p>}
            </div>
            <div>
              <h3><Icon name="message" size={20} /> When someone shares your link</h3>
              <div className="share">
                {res.social.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={res.social.image} alt="" loading="lazy" />
                ) : (
                  <span className="share-noimg">No share image set</span>
                )}
                <span className="share-t">
                  <small>{res.host}</small>
                  <b>{res.social.title || "No title"}</b>
                  <span>{res.social.desc || "No description"}</span>
                </span>
              </div>
            </div>
          </section>

          {/* ---------- Speed details ---------- */}
          <section className="ar-block" id="ar-speedbox">
            <h3><Icon name="gauge" size={20} /> Speed measurements</h3>
            <div className="ar-tiles">
              <div className={tone(res.timing.ttfb < 600 ? 95 : res.timing.ttfb < 1500 ? 60 : 20)}><small>Server response</small><b>{sec(res.timing.ttfb)}</b></div>
              <div className={tone(res.timing.download < 2000 ? 95 : res.timing.download < 4000 ? 60 : 20)}><small>Page download</small><b>{sec(res.timing.download)}</b></div>
              <div className={tone(res.weight < 1.5e6 ? 95 : res.weight < 3e6 ? 60 : 20)}><small>Page weight</small><b>{kb(res.weight)}</b></div>
              <div><small>Files loaded</small><b>{res.resources.reduce((a, r) => a + r.count, 0)}</b></div>
              {res.google && (
                <>
                  <div className={tone(res.google.score)}><small>Google mobile score</small><b>{res.google.score}</b></div>
                  {res.google.lcp && <div><small>Main content visible</small><b>{res.google.lcp}</b></div>}
                  {res.google.tbt && <div><small>Time frozen</small><b>{res.google.tbt}</b></div>}
                  {res.google.cls && <div><small>Layout shift</small><b>{res.google.cls}</b></div>}
                </>
              )}
            </div>
            {res.weight > 0 && (
              <div className="ar-weight">
                <div className="ar-bar" role="img" aria-label="Page weight by file type">
                  {res.resources.filter((r) => r.bytes > 0).map((r) => (
                    <span key={r.kind} className={`k-${r.kind.toLowerCase()}`} style={{ flexGrow: r.bytes }} title={`${r.kind}: ${kb(r.bytes)}`} />
                  ))}
                </div>
                <ul className="ar-legend">
                  {res.resources.map((r) => (
                    <li key={r.kind}><i className={`k-${r.kind.toLowerCase()}`} /> {r.kind}: {r.count} file{r.count === 1 ? "" : "s"}, {kb(r.bytes)}</li>
                  ))}
                </ul>
              </div>
            )}
            {res.images.some((i) => i.bytes > 0) && (
              <details className="ar-more" open={printing || undefined}>
                <summary>Largest images ({res.imageCount} on the page)</summary>
                <div className="ar-table-wrap">
                  <table className="ar-table">
                    <thead><tr><th>Image</th><th>Format</th><th>Size</th><th>Alt text</th></tr></thead>
                    <tbody>
                      {res.images.filter((i) => i.bytes > 0).slice(0, 10).map((i) => (
                        <tr key={i.src} className={i.bytes > 300 * 1024 ? "bad" : ""}>
                          <td><a href={i.src} target="_blank" rel="noopener noreferrer nofollow">{shortUrl(i.src)}</a></td>
                          <td>{i.format || "?"}</td>
                          <td>{kb(i.bytes)}</td>
                          <td>{i.alt === null ? <span className="bad">Missing</span> : i.alt || <span className="muted">Decorative</span>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            )}
          </section>

          {/* ---------- All checks by category ---------- */}
          <div className="ar-filter no-print">
            <label>
              <input type="checkbox" checked={onlyIssues} onChange={(e) => setOnlyIssues(e.target.checked)} /> Show only things to fix
            </label>
            <button type="button" className="ar-link" onClick={() => setOpen(new Set(open.size ? [] : res.checks.map((c) => c.id)))}>
              {open.size ? "Collapse all" : "Expand all details"}
            </button>
          </div>

          {CATS.map((cat) => {
            const list = res.checks.filter((c) => c.cat === cat);
            const shown = printing || !onlyIssues ? list : list.filter((c) => c.status === "fail" || c.status === "warn");
            const passed = list.filter((c) => c.status === "pass").length;
            return (
              <section className="ar-block ar-cat" id={`ar-${cat}`} key={cat}>
                <div className="ar-cat-head">
                  <Gauge score={res.scores[cat]} size={64} />
                  <div>
                    <h3><Icon name={CAT_ICON[cat]} size={20} /> {CAT_INFO[cat].label}</h3>
                    <p>{CAT_INFO[cat].plain}</p>
                  </div>
                  <span className="ar-cat-count">{passed}/{list.filter((c) => c.status !== "info").length} passed</span>
                </div>
                {shown.length ? (
                  <ul className="ar-checks">
                    {shown.map((c) => (
                      <CheckRow key={c.id} c={c} open={printing || open.has(c.id)} onToggle={() => toggle(c.id)} />
                    ))}
                  </ul>
                ) : (
                  <p className="ck-none"><Icon name="check" size={15} /> Everything in this section passed.</p>
                )}
                {onlyIssues && !printing && shown.length < list.length && (
                  <button type="button" className="ar-link no-print" onClick={() => setOnlyIssues(false)}>
                    Show all {list.length} checks in this section
                  </button>
                )}

                {cat === "seo" && (
                  <div className="ar-extra">
                    <div>
                      <h4>Page headings</h4>
                      {res.headings.length ? (
                        <ol className="ar-outline" tabIndex={0} aria-label="Page headings">
                          {res.headings.slice(0, printing ? 40 : 14).map((h, i) => (
                            <li key={i} style={{ paddingLeft: (h.level - 1) * 14 }}><em>H{h.level}</em> {h.text}</li>
                          ))}
                        </ol>
                      ) : (
                        <p className="muted">No headings found.</p>
                      )}
                    </div>
                    <div>
                      <h4>Links</h4>
                      <ul className="ar-kv">
                        <li><span>Internal links</span><b>{res.links.internal}</b></li>
                        <li><span>External links</span><b>{res.links.external}</b></li>
                        <li><span>Links tested</span><b>{res.links.checked}</b></li>
                        <li><span>Broken</span><b className={res.links.broken.length ? "bad" : "good"}>{res.links.broken.length}</b></li>
                      </ul>
                      <h4>Structured data</h4>
                      <p className="ar-chips">{res.schemaTypes.length ? res.schemaTypes.map((t) => <span key={t}>{t}</span>) : <span className="muted">None found</span>}</p>
                    </div>
                  </div>
                )}
                {cat === "security" && (
                  <div className="ar-extra">
                    <div>
                      <h4>SSL certificate</h4>
                      {res.security.ssl ? (
                        <ul className="ar-kv">
                          <li><span>Status</span><b className={res.security.ssl.valid ? "good" : "bad"}>{res.security.ssl.valid ? "Valid" : "Invalid"}</b></li>
                          <li><span>Issued by</span><b>{res.security.ssl.issuer}</b></li>
                          <li><span>Expires</span><b className={res.security.ssl.daysLeft > 30 ? "" : "bad"}>{res.security.ssl.validTo} ({res.security.ssl.daysLeft} days)</b></li>
                          <li><span>Protocol</span><b>{res.security.ssl.protocol}</b></li>
                        </ul>
                      ) : (
                        <p className="muted">No HTTPS certificate found.</p>
                      )}
                    </div>
                    <div>
                      <h4>Security headers</h4>
                      <ul className="ar-kv">
                        {res.security.headers.map((h) => (
                          <li key={h.name}><span>{h.label}</span><b className={h.value ? "good" : "bad"}>{h.value ? "Set" : "Missing"}</b></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {cat === "business" && (
                  <div className="ar-extra">
                    <div>
                      <h4>Contact details found</h4>
                      <ul className="ar-kv">
                        <li><span>Phone</span><b>{res.business.phones.join(", ") || <span className="bad">None</span>}</b></li>
                        <li><span>Email</span><b>{res.business.emails.join(", ") || <span className="muted">None</span>}</b></li>
                        <li><span>Address</span><b>{res.business.address || <span className="muted">None</span>}</b></li>
                        <li><span>Social</span><b>{res.business.socials.join(", ") || <span className="muted">None</span>}</b></li>
                      </ul>
                    </div>
                    <div>
                      <h4>Calls to action found</h4>
                      <p className="ar-chips">{res.business.ctas.length ? res.business.ctas.map((c) => <span key={c}>{c}</span>) : <span className="bad">None found</span>}</p>
                      <h4>Analytics</h4>
                      <p className="ar-chips">{res.business.analytics.length ? res.business.analytics.map((c) => <span key={c}>{c}</span>) : <span className="bad">None installed</span>}</p>
                    </div>
                  </div>
                )}
                {cat === "content" && (
                  <div className="ar-extra">
                    <div>
                      <h4>Text summary</h4>
                      <ul className="ar-kv">
                        <li><span>Words</span><b>{res.content.words}</b></li>
                        <li><span>Readability</span><b>{res.content.readingEase !== null ? `${res.content.readingEase}/100 · ` : ""}{res.content.readingLabel}</b></li>
                      </ul>
                    </div>
                    <div>
                      <h4>Most-used words</h4>
                      <p className="ar-chips">{res.content.topWords.length ? res.content.topWords.map((w) => <span key={w.word}>{w.word} <i>{w.count}</i></span>) : <span className="muted">Not enough text</span>}</p>
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          {/* ---------- Tech ---------- */}
          <section className="ar-block" id="ar-tech">
            <h3><Icon name="layers" size={20} /> What your site is built with</h3>
            {res.tech.length ? (
              <ul className="ar-tech">
                {res.tech.map((t) => (
                  <li key={t.name}><b>{t.name}</b><small>{t.kind}</small></li>
                ))}
              </ul>
            ) : (
              <p className="muted">We couldn&apos;t identify the platform. It may be custom-built.</p>
            )}
            {res.thirdParties.length > 0 && (
              <details className="ar-more" open={printing || undefined}>
                <summary>{res.thirdParties.length} outside services load on this page</summary>
                <p className="ar-chips">{res.thirdParties.map((t) => <span key={t}>{t}</span>)}</p>
              </details>
            )}
          </section>

          <div className="ck-cta no-print">
            <div>
              <b>Want all of this fixed?</b>
              <span>
                Send us this report and we&apos;ll reply with a free, plain-English fix plan and a fixed price. Most of
                these issues are solved by a new, fast website from $100.
              </span>
            </div>
            <Link className="btn btn-lime btn-lg" href="/contact" data-plan="starter">
              Get my free fix plan <Icon name="arrow-up-right" size={18} />
            </Link>
          </div>
          <div className="ar-print-foot print-only">
            <div>
              <b>Want all of this fixed?</b>
              <span>WebWorry builds fast, secure, Google-ready websites for small businesses, from $100. Send us this report for a free fix plan and a fixed price.</span>
            </div>
            <span className="apf-contact">
              <b>{site.url.replace(/^https?:\/\//, "")}</b>
              <span>{site.email}</span>
              <span>WhatsApp {site.phone}</span>
            </span>
          </div>
          <p className="ck-note">
            {res.google ? "Speed combines our measurements with Google Lighthouse. " : ""}
            Automated checks of the page as it loaded at the time of the test; results can vary slightly between runs. Report by WebWorry.
          </p>
        </div>
      )}
    </div>
  );
}
