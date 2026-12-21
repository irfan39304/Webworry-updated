import { parse, type HTMLElement } from "node-html-parser";
import { pool, probe, safeFetch, sslInfo, UserError, type AssetInfo, type Fetched } from "./net";
import { CATS, type Cat, type Check, type Impact, type Report, type Status } from "./types";

/* ------------------------------------------------------------------ helpers */

const kb = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const sec = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const clip = (s: string, n = 90) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const clean = (s: string) => s.replace(/\s+/g, " ").trim();

const STOP = new Set(
  "the a an and or of to in on for with at by from is are was were be been it its this that these those as your you we our us i me my they them their he she his her not no yes but if so do does did can will just have has had more most all any some about into over than then there here what which who when where why how also get got one two new very".split(" "),
);

function syllables(w: string) {
  const s = w.toLowerCase().replace(/[^a-z]/g, "");
  if (s.length <= 3) return 1;
  const m = s.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]{1,2}/g);
  return Math.max(1, m?.length ?? 1);
}

/** Known platforms, tools and services, detected from HTML and headers. */
const TECH: { name: string; kind: string; re: RegExp; hdr?: RegExp }[] = [
  { name: "WordPress", kind: "Website platform", re: /wp-content|wp-includes|<meta[^>]+generator[^>]+wordpress/i },
  { name: "Wix", kind: "Website builder", re: /static\.wixstatic\.com|wix-bolt|_wixCssImports/i, hdr: /x-wix/i },
  { name: "Squarespace", kind: "Website builder", re: /static1\.squarespace\.com|squarespace-cdn|Static\.SQUARESPACE_CONTEXT/i },
  { name: "Shopify", kind: "Online store", re: /cdn\.shopify\.com|Shopify\.theme/i },
  { name: "Webflow", kind: "Website builder", re: /data-wf-site|webflow\.js|website-files\.com/i },
  { name: "GoDaddy Website Builder", kind: "Website builder", re: /img1\.wsimg\.com|godaddy-website-builder/i },
  { name: "Weebly", kind: "Website builder", re: /weebly\.com|editmysite\.com/i },
  { name: "Duda", kind: "Website builder", re: /dudaone|cdn-website\.com/i },
  { name: "Joomla", kind: "Website platform", re: /\/media\/jui\/|<meta[^>]+generator[^>]+joomla/i },
  { name: "Drupal", kind: "Website platform", re: /drupal-settings-json|\/sites\/default\/files/i },
  { name: "WooCommerce", kind: "Online store", re: /woocommerce/i },
  { name: "BigCommerce", kind: "Online store", re: /bigcommerce\.com/i },
  { name: "Elementor", kind: "Page builder", re: /elementor-(widget|section|element|kit)|\/plugins\/elementor\//i },
  { name: "Divi", kind: "Page builder", re: /et_pb_section|\/themes\/Divi\//i },
  { name: "Next.js", kind: "Framework", re: /\/_next\/static/i },
  { name: "Gatsby", kind: "Framework", re: /___gatsby/i },
  { name: "Nuxt", kind: "Framework", re: /__nuxt|_nuxt\//i },
  { name: "Angular", kind: "Framework", re: /ng-version=/i },
  { name: "React", kind: "JavaScript library", re: /data-reactroot|react-dom/i },
  { name: "Vue.js", kind: "JavaScript library", re: /data-v-[0-9a-f]{6}|vue(\.min)?\.js/i },
  { name: "jQuery", kind: "JavaScript library", re: /jquery[.-]?(\d[\d.]*)?(\.min)?\.js|jquery\.com/i },
  { name: "Bootstrap", kind: "CSS framework", re: /bootstrap(\.min)?\.(css|js)/i },
  { name: "Tailwind CSS", kind: "CSS framework", re: /tailwind/i },
  { name: "Google Analytics", kind: "Analytics", re: /gtag\(|google-analytics\.com|googletagmanager\.com\/gtag/i },
  { name: "Google Tag Manager", kind: "Analytics", re: /googletagmanager\.com\/gtm\.js|GTM-[A-Z0-9]+/ },
  { name: "Meta Pixel", kind: "Advertising", re: /fbq\(|connect\.facebook\.net\/[^"']+fbevents/i },
  { name: "Microsoft Clarity", kind: "Analytics", re: /clarity\.ms/i },
  { name: "Hotjar", kind: "Analytics", re: /hotjar/i },
  { name: "Plausible", kind: "Analytics", re: /plausible\.io/i },
  { name: "HubSpot", kind: "Marketing", re: /js\.hs-scripts\.com|hubspot/i },
  { name: "Mailchimp", kind: "Marketing", re: /mailchimp|list-manage\.com/i },
  { name: "Google Fonts", kind: "Fonts", re: /fonts\.googleapis\.com/i },
  { name: "Font Awesome", kind: "Icons", re: /font-?awesome/i },
  { name: "reCAPTCHA", kind: "Security", re: /recaptcha/i },
  { name: "Cloudflare", kind: "CDN / hosting", re: /cdnjs\.cloudflare\.com|\/cdn-cgi\//i, hdr: /cloudflare|cf-ray/i },
  { name: "Vercel", kind: "CDN / hosting", re: /^$/, hdr: /x-vercel/i },
  { name: "Netlify", kind: "CDN / hosting", re: /^$/, hdr: /netlify|x-nf-request-id/i },
  { name: "Amazon CloudFront", kind: "CDN / hosting", re: /cloudfront\.net/i, hdr: /cloudfront/i },
  { name: "Stripe", kind: "Payments", re: /js\.stripe\.com/i },
  { name: "PayPal", kind: "Payments", re: /paypal\.com\/sdk|paypalobjects/i },
  { name: "Calendly", kind: "Booking", re: /calendly\.com/i },
  { name: "Tawk.to", kind: "Live chat", re: /tawk\.to/i },
  { name: "Intercom", kind: "Live chat", re: /intercom/i },
  { name: "Crisp", kind: "Live chat", re: /crisp\.chat/i },
  { name: "WhatsApp chat", kind: "Live chat", re: /wa\.me\/|api\.whatsapp\.com/i },
  { name: "Google Maps", kind: "Maps", re: /google\.com\/maps|maps\.googleapis\.com|goo\.gl\/maps|maps\.app\.goo\.gl/i },
  { name: "YouTube embed", kind: "Video", re: /youtube\.com\/embed|youtube-nocookie/i },
];

const SOCIAL = /(facebook\.com|instagram\.com|linkedin\.com|twitter\.com|x\.com|youtube\.com|tiktok\.com|pinterest\.com|yelp\.com|nextdoor\.com|threads\.net)\//i;
const CTA = /\b(book|call|contact|quote|estimate|order|buy|shop|get started|start|reserve|schedule|appointment|sign ?up|subscribe|enquire|inquire|request|apply|donate|join|try|hire|talk to)\b/i;

/* ------------------------------------------------------------- Lighthouse */

async function lighthouse(url: string): Promise<Report["google"]> {
  const key = process.env.PSI_API_KEY;
  if (!key) return null;
  try {
    const q = new URLSearchParams({ url, strategy: "mobile", key, category: "PERFORMANCE" });
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 45000);
    const r = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`, { signal: ctrl.signal }).finally(() => clearTimeout(t));
    if (!r.ok) return null;
    const lh = (await r.json()).lighthouseResult;
    const a = lh.audits;
    return {
      score: Math.round((lh.categories.performance?.score ?? 0) * 100),
      lcp: a["largest-contentful-paint"]?.displayValue,
      fcp: a["first-contentful-paint"]?.displayValue,
      tbt: a["total-blocking-time"]?.displayValue,
      cls: a["cumulative-layout-shift"]?.displayValue,
      si: a["speed-index"]?.displayValue,
      shot: a["final-screenshot"]?.details?.data,
    };
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ audit */

export async function runAudit(input: string): Promise<Report> {
  let raw = input.trim();
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let startUrl: URL;
  try {
    startUrl = new URL(raw);
  } catch {
    throw new UserError("Please enter a website address, like yourbusiness.com");
  }

  const lhPromise = lighthouse(startUrl.toString());

  let page: Fetched | null = null;
  try {
    page = await safeFetch(startUrl.toString());
  } catch (e) {
    if (e instanceof UserError) throw e;
    if (startUrl.protocol === "https:") page = await safeFetch(startUrl.toString().replace(/^https:/, "http:")).catch(() => null);
    if (!page)
      throw new UserError(
        (e as Error).name === "AbortError" ? "That website took too long to respond (over 15 seconds)." : "We couldn't open that website. Check the address is right and the site is online.",
      );
  }
  const { res, url: final, ttfb, total, body: html, bytes, hops } = page;
  if (res.status >= 400) throw new UserError(`That website answered with an error (${res.status}). Check the address, or the site may be down or blocking automated checks.`);
  if (!/html/i.test(res.headers.get("content-type") ?? "html")) throw new UserError("That address isn't a web page. Try your homepage address.");

  const H = res.headers;
  const https = final.protocol === "https:";
  const origin = final.origin;
  const host = final.hostname;
  const root = parse(html, { comment: false, blockTextElements: { script: true, style: true, noscript: true, pre: true } });
  const head = root.querySelector("head") ?? root;
  const abs = (s?: string | null) => {
    if (!s || /^(data|javascript|mailto|tel|sms|#)/i.test(s.trim())) return null;
    try {
      const u = new URL(s.trim(), final);
      return /^https?:$/.test(u.protocol) ? u : null;
    } catch {
      return null;
    }
  };
  const metaBy = (key: string) =>
    root.querySelectorAll("meta").find((m) => (m.getAttribute("name") ?? m.getAttribute("property") ?? "").toLowerCase() === key.toLowerCase())?.getAttribute("content")?.trim() ?? "";

  /* ---- page facts ---- */
  const title = clean(root.querySelector("title")?.text ?? "");
  const desc = metaBy("description");
  const viewport = metaBy("viewport");
  const robotsMeta = metaBy("robots").toLowerCase();
  const generator = metaBy("generator");
  const htmlEl = root.querySelector("html");
  const lang = htmlEl?.getAttribute("lang") ?? "";
  const doctype = /^\s*<!doctype html/i.test(html);
  const charset = !!head.querySelector("meta[charset]") || /charset=/i.test(H.get("content-type") ?? "") || /<meta[^>]+charset/i.test(html);
  const linkTags = head.querySelectorAll("link");
  const rel = (l: HTMLElement) => (l.getAttribute("rel") ?? "").toLowerCase();
  const canonicalHref = linkTags.find((l) => rel(l) === "canonical")?.getAttribute("href") ?? "";
  const canonical = abs(canonicalHref);
  const favicon = linkTags.some((l) => rel(l).includes("icon"));
  const hreflangs = linkTags.filter((l) => rel(l) === "alternate" && l.getAttribute("hreflang")).length;
  const og = { title: metaBy("og:title"), desc: metaBy("og:description"), image: metaBy("og:image"), site: metaBy("og:site_name") };
  const twitterCard = metaBy("twitter:card");

  const headings = root.querySelectorAll("h1,h2,h3,h4,h5,h6").map((h) => ({ level: Number(h.tagName[1]), text: clip(clean(h.text), 120) })).filter((h) => h.text);
  const h1s = headings.filter((h) => h.level === 1);
  const h2s = headings.filter((h) => h.level === 2);
  let skipped = false;
  headings.reduce((prev, h) => {
    if (prev && h.level > prev + 1) skipped = true;
    return h.level;
  }, 0);

  // Structured data
  const schemaTypes = new Set<string>();
  let schemaBlob = "";
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    schemaBlob += s.text;
    for (const m of s.text.matchAll(/"@type"\s*:\s*(\[[^\]]*\]|"[^"]+")/g)) m[1].replace(/[[\]"\s]/g, "").split(",").filter(Boolean).forEach((t) => schemaTypes.add(t));
  }
  if (/itemtype=["']https?:\/\/schema\.org\/(\w+)/i.test(html)) for (const m of html.matchAll(/itemtype=["']https?:\/\/schema\.org\/(\w+)/gi)) schemaTypes.add(m[1]);
  const localSchema = [...schemaTypes].some((t) => /LocalBusiness|Organization|Restaurant|Store|Dentist|Physician|Attorney|Plumber|Electrician|Contractor|Salon|Spa|Agent|Gym|Clinic|Service|Corporation|Business/i.test(t));

  // Text content
  const bodyEl = root.querySelector("body") ?? root;
  const textAll = clean(bodyEl.querySelectorAll("script,style,noscript,svg,template").reduce((t, el) => t.replace(el.text, " "), bodyEl.text));
  const wordsArr = textAll.split(" ").filter((w) => /[a-z]/i.test(w));
  const words = wordsArr.length;
  // Readability uses real prose only (paragraphs and list items), each block counted as at least one sentence.
  const prose = bodyEl.querySelectorAll("p,li,blockquote,td,dd").map((el) => clean(el.text)).filter((t) => t.split(" ").length >= 4);
  const proseWords = prose.flatMap((t) => t.split(" ").filter((w) => /[a-z]/i.test(w)));
  const sentences = Math.max(1, prose.reduce((a, t) => a + Math.max(1, (t.match(/[.!?]+(\s|$)/g) ?? []).length), 0));
  const syl = proseWords.reduce((a, w) => a + syllables(w), 0);
  const readingEase =
    proseWords.length >= 80 ? Math.max(0, Math.min(100, Math.round(206.835 - 1.015 * (proseWords.length / sentences) - 84.6 * (syl / proseWords.length)))) : null;
  const readingLabel =
    readingEase === null ? "Not enough text to measure" : readingEase >= 70 ? "Easy to read" : readingEase >= 50 ? "Fairly easy to read" : readingEase >= 30 ? "Hard to read" : "Very hard to read";
  const freq = new Map<string, number>();
  for (const w of wordsArr) {
    const k = w.toLowerCase().replace(/[^a-z0-9'-]/g, "").replace(/^'+|'+$/g, "");
    if (k.length < 3 || STOP.has(k) || /^\d+$/.test(k)) continue;
    freq.set(k, (freq.get(k) ?? 0) + 1);
  }
  const topWords = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([word, count]) => ({ word, count }));
  const textRatio = bytes ? Math.round((Buffer.byteLength(textAll) / bytes) * 100) : 0;
  const lorem = /lorem ipsum|dolor sit amet/i.test(textAll);
  const construction = /under construction|coming soon|site is being built|launching soon/i.test(textAll) && words < 300;
  const year = new Date().getFullYear();
  const copyright = textAll.match(/(?:©|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/i)?.[1];

  // Links
  const anchors = root.querySelectorAll("a");
  const internal = new Set<string>();
  const external = new Set<string>();
  let emptyLinks = 0;
  let unsafeBlank = 0;
  const phones = new Set<string>();
  const emails = new Set<string>();
  const socials = new Set<string>();
  const ctas = new Set<string>();
  let hasMap = /google\.com\/maps|maps\.googleapis|maps\.app\.goo\.gl|goo\.gl\/maps|openstreetmap|mapbox/i.test(html);
  for (const a of anchors) {
    const href = (a.getAttribute("href") ?? "").trim();
    const label = clean(a.text) || a.getAttribute("aria-label") || a.getAttribute("title") || a.querySelector("img")?.getAttribute("alt") || "";
    if (!label && !a.querySelector("svg[aria-label],img[alt]")) emptyLinks++;
    if (a.getAttribute("target") === "_blank" && !/noopener|noreferrer/i.test(a.getAttribute("rel") ?? "")) unsafeBlank++;
    if (/^tel:/i.test(href)) phones.add(decodeURIComponent(href.slice(4)).replace(/[^\d+]/g, ""));
    if (/^mailto:/i.test(href)) emails.add(href.slice(7).split("?")[0]);
    const cl = label.replace(/[→↗›»>]+\s*$/g, "").trim();
    if (cl && CTA.test(cl) && cl.length <= 40 && ![...ctas].some((c) => c.toLowerCase() === cl.toLowerCase())) ctas.add(cl);
    const u = abs(href);
    if (!u) continue;
    u.hash = "";
    if (SOCIAL.test(u.toString()) && !/sharer|share\?|intent\//i.test(u.toString())) socials.add(u.hostname.replace(/^www\./, ""));
    if (/maps\.|\/maps/i.test(u.toString())) hasMap = true;
    if (u.hostname.replace(/^www\./, "") === host.replace(/^www\./, "")) internal.add(u.toString());
    else external.add(u.toString());
  }
  for (const b of root.querySelectorAll("button,input[type=submit]")) {
    const l = clean(b.text || b.getAttribute("value") || "").replace(/[→↗›»>]+\s*$/g, "").trim();
    if (l && CTA.test(l) && l.length <= 40 && ![...ctas].some((c) => c.toLowerCase() === l.toLowerCase())) ctas.add(l);
  }
  const phoneText = textAll.match(/(?:\+?1[\s.-]?)?\(?\b[2-9]\d{2}\)?[\s.-]\d{3}[\s.-]\d{4}\b|\+\d{1,3}[\s.-]?\d{2,4}[\s.-]?\d{3,4}[\s.-]?\d{3,4}/g) ?? [];
  phoneText.slice(0, 3).forEach((p) => phones.add(p.trim()));
  (textAll.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/g) ?? []).slice(0, 3).forEach((e) => emails.add(e));
  const addressMatch =
    textAll.match(/\d{1,5}\s+[A-Z][\w.]*(?:\s+[A-Z][\w.]*){0,4}\s+(?:St|Street|Ave|Avenue|Rd|Road|Blvd|Boulevard|Dr|Drive|Ln|Lane|Way|Ct|Court|Pl|Place|Pkwy|Hwy|Suite)\b[^.]{0,60}?\b[A-Z]{2}\s+\d{5}/) ??
    textAll.match(/\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)?,\s*[A-Z]{2}\s+\d{5}(?:-\d{4})?\b/);
  const address = addressMatch?.[0] ? clip(addressMatch[0], 90) : /"streetAddress"\s*:\s*"([^"]+)"/.exec(schemaBlob)?.[1] ?? null;
  const hours = /openingHours|opening hours|business hours|hours of operation|\b(mon|monday)\s*[-–:]/i.test(html);
  const reviews = /AggregateRating|"Review"|testimonial|reviews?\b|★|stars?\b/i.test(html);
  const privacy = anchors.some((a) => /privacy/i.test(a.text + (a.getAttribute("href") ?? "")));
  const forms = root.querySelectorAll("form");

  // Images
  const imgEls = root.querySelectorAll("img");
  const imgInfo = imgEls.map((i) => ({
    src: abs(i.getAttribute("src") ?? i.getAttribute("data-src") ?? "")?.toString() ?? "",
    alt: i.getAttribute("alt") ?? null,
    lazy: (i.getAttribute("loading") ?? "").toLowerCase() === "lazy" || i.hasAttribute("data-src"),
    sized: i.hasAttribute("width") && i.hasAttribute("height"),
    srcset: i.hasAttribute("srcset") || !!i.closest("picture"),
  }));
  const noAlt = imgInfo.filter((i) => i.alt === null).length;
  const lazyCount = imgInfo.filter((i) => i.lazy).length;
  const unsized = imgInfo.filter((i) => !i.sized).length;

  // Accessibility bits
  const inputs = root.querySelectorAll("input,select,textarea").filter((i) => !/hidden|submit|button|reset|image/i.test(i.getAttribute("type") ?? ""));
  const labelFor = new Set(root.querySelectorAll("label[for]").map((l) => l.getAttribute("for")));
  const unlabeled = inputs.filter(
    (i) => !i.getAttribute("aria-label") && !i.getAttribute("aria-labelledby") && !(i.id && labelFor.has(i.id)) && !i.closest("label") && !i.getAttribute("title"),
  ).length;
  const nameless = root.querySelectorAll("button").filter((b) => !clean(b.text) && !b.getAttribute("aria-label") && !b.getAttribute("title")).length;
  const iframesNoTitle = root.querySelectorAll("iframe").filter((f) => !f.getAttribute("title")).length;
  const hasMain = !!root.querySelector("main,[role=main]");
  const legacy = /<(font|center|marquee|blink|frameset|frame)\b/i.test(html) || /\.swf\b|<embed\b|<applet\b/i.test(html);
  const zoomLocked = /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport);

  // Resources
  const scriptEls = root.querySelectorAll("script[src]");
  const headScripts = head.querySelectorAll("script[src]").filter((s) => !s.hasAttribute("async") && !s.hasAttribute("defer") && (s.getAttribute("type") ?? "") !== "module");
  const styleEls = linkTags.filter((l) => rel(l) === "stylesheet");
  const res2 = (kind: string, els: HTMLElement[], attr: string) =>
    els.map((e) => ({ kind, url: abs(e.getAttribute(attr))?.toString() })).filter((x): x is { kind: string; url: string } => !!x.url);
  const assets = [
    ...res2("JavaScript", scriptEls, "src"),
    ...res2("CSS", styleEls, "href"),
    ...imgInfo.filter((i) => i.src).map((i) => ({ kind: "Images", url: i.src })),
  ];
  const uniqueAssets = [...new Map(assets.map((a) => [a.url, a])).values()];
  const thirdParties = [...new Set(uniqueAssets.map((a) => new URL(a.url).hostname).filter((h) => h.replace(/^www\./, "") !== host.replace(/^www\./, "") && !h.endsWith(`.${host.replace(/^www\./, "")}`)))];

  // Tech
  const hdrStr = [...H.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
  const tech = TECH.filter((t) => t.re.test(html) || (t.hdr && t.hdr.test(hdrStr))).map((t) => ({ name: t.name, kind: t.kind }));
  const server = H.get("server") ?? "";
  const powered = H.get("x-powered-by") ?? "";
  if (server && !tech.some((t) => server.toLowerCase().includes(t.name.toLowerCase().split(" ")[0])))
    tech.push({ name: clip(server, 30), kind: "Web server" });
  const jqVer = html.match(/jquery[.-]?(\d+\.\d+(?:\.\d+)?)(?:\.min)?\.js/i)?.[1] ?? html.match(/jquery\.js\?ver=(\d+\.\d+(?:\.\d+)?)/i)?.[1];
  const wpVer = generator.match(/wordpress\s*([\d.]+)/i)?.[1];

  /* ---- parallel network checks ---- */
  const linkSample = [...[...internal].filter((u) => u !== final.toString()).slice(0, 18), ...[...external].filter((u) => !SOCIAL.test(u)).slice(0, 8)];
  const altHost = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
  const [assetInfo, linkInfo, robots, sitemap, notFound, httpCheck, altCheck, ssl, google] = await Promise.all([
    pool(uniqueAssets.slice(0, 45), 10, (a) => probe(a.url, 6000)),
    pool(linkSample, 8, (u) => probe(u, 7000)),
    safeFetch(`${origin}/robots.txt`, { timeout: 6000, maxBytes: 128 * 1024 }).catch(() => null),
    safeFetch(`${origin}/sitemap.xml`, { timeout: 7000, maxBytes: 512 * 1024 }).catch(() => null),
    safeFetch(`${origin}/this-page-should-not-exist-${Date.now().toString(36)}`, { timeout: 7000, maxBytes: 64 * 1024 }).catch(() => null),
    https ? safeFetch(`http://${final.host}/`, { timeout: 6000, maxBytes: 2048 }).catch(() => null) : Promise.resolve(null),
    safeFetch(`${final.protocol}//${altHost}/`, { timeout: 6000, maxBytes: 2048 }).catch(() => null),
    https ? sslInfo(host) : Promise.resolve(null),
    lhPromise,
  ]);

  const sized = new Map<string, AssetInfo>(assetInfo.map((a) => [a.url, a]));
  const byKind = new Map<string, { count: number; bytes: number }>([["HTML", { count: 1, bytes }]]);
  for (const a of uniqueAssets) {
    const k = byKind.get(a.kind) ?? { count: 0, bytes: 0 };
    k.count++;
    k.bytes += sized.get(a.url)?.size ?? 0;
    byKind.set(a.kind, k);
  }
  const weight = [...byKind.values()].reduce((s, k) => s + k.bytes, 0);
  const images = imgInfo
    .filter((i) => i.src)
    .map((i) => ({ src: i.src, bytes: sized.get(i.src)?.size ?? 0, alt: i.alt, format: (sized.get(i.src)?.type.split("/")[1] ?? i.src.split("?")[0].split(".").pop() ?? "").toLowerCase() }))
    .filter((v, idx, arr) => arr.findIndex((x) => x.src === v.src) === idx)
    .sort((a, b) => b.bytes - a.bytes);
  const bigImages = images.filter((i) => i.bytes > 300 * 1024);
  const sizedImages = images.filter((i) => i.bytes > 0 || i.format);
  const modernImgs = sizedImages.filter((i) => /webp|avif|svg/.test(i.format));
  const legacyImgs = sizedImages.filter((i) => /jpe?g|png|gif|bmp/.test(i.format));
  const cachedAssets = assetInfo.filter((a) => a.ok && /max-age=(\d+)/.test(a.cache) && Number(a.cache.match(/max-age=(\d+)/)![1]) >= 86400);
  const okAssets = assetInfo.filter((a) => a.ok);
  const broken = linkInfo
    .filter((l) => l.status === 404 || l.status === 410 || l.status >= 500 || (l.status === 0 && l.error === "unreachable"))
    .map((l) => ({ url: l.url, status: l.status ? String(l.status) : "unreachable" }));

  const robotsTxt = robots && robots.res.ok && !/<html/i.test(robots.body) ? robots.body : null;
  const blocksAll = !!robotsTxt && /user-agent:\s*\*[^]*?disallow:\s*\/\s*(\n|$)/i.test(robotsTxt.split(/user-agent:/i).slice(0, 3).join("user-agent:"));
  const sitemapInRobots = !!robotsTxt && /sitemap:/i.test(robotsTxt);
  let sitemapOk = !!sitemap && sitemap.res.ok && /<(urlset|sitemapindex)/i.test(sitemap.body);
  if (!sitemapOk && sitemapInRobots) {
    const sm = robotsTxt!.match(/sitemap:\s*(\S+)/i)?.[1];
    const r = sm ? await safeFetch(sm, { timeout: 6000, maxBytes: 512 * 1024 }).catch(() => null) : null;
    sitemapOk = !!r && r.res.ok && /<(urlset|sitemapindex)/i.test(r.body);
  }
  const soft404 = !!notFound && notFound.res.status === 200;
  const httpRedirects = !https ? false : !httpCheck || httpCheck.url.protocol === "https:";
  const altConsistent = !altCheck || altCheck.url.hostname === host;

  /* ---- build checks ---- */
  const checks: Check[] = [];
  const add = (cat: Cat, id: string, impact: Impact, status: Status, title: string, found: string, why: string, fix?: string, items?: string[]) =>
    checks.push({ cat, id, impact, status, title, found, why, fix: status === "pass" || status === "info" ? undefined : fix, items: items?.length ? items.slice(0, 12) : undefined });
  const tri = (good: boolean, ok: boolean): Status => (good ? "pass" : ok ? "warn" : "fail");

  // SPEED
  add("speed", "ttfb", "high", tri(ttfb < 600, ttfb < 1500), "Server response time", `Your server took ${sec(ttfb)} to start sending the page${hops.length ? ` (including ${plural(hops.length, "redirect")})` : ""}.`,
    "Nothing appears until the server answers. Under 0.6 s is good; over 1.5 s feels broken on a phone.", "Move to faster hosting, turn on page caching, or put the site behind a CDN like Cloudflare.");
  add("speed", "download", "medium", tri(total < 2000, total < 4000), "Page download time", `The HTML page finished downloading in ${sec(total)}.`,
    "A slow download delays everything else on the page.", "Reduce the page size and enable caching and compression on the server.");
  add("speed", "redirects", "low", tri(hops.length <= 1, hops.length <= 2), "Redirect chain", hops.length ? `${plural(hops.length, "redirect")} before the page loads: ${hops.map((h) => new URL(h).host + new URL(h).pathname).join(" → ")} → ${final.host}${final.pathname}` : "No redirects. Visitors land straight on the page.",
    "Each redirect adds a round trip before anything loads.", "Link directly to the final address and set a single redirect from http/www to the preferred version.");
  add("speed", "weight", "high", tri(weight < 1.5 * 1024 * 1024, weight < 3 * 1024 * 1024), "Total page weight", `About ${kb(weight)} across ${plural(uniqueAssets.length + 1, "file")} (HTML, scripts, styles and images we could measure).`,
    "Heavy pages are slow on mobile data and cost visitors money. Aim for under 1.5 MB.", "Compress and resize images, remove unused plugins and scripts, and lazy-load what's below the fold.");
  add("speed", "html-size", "low", tri(bytes < 150 * 1024, bytes < 400 * 1024), "HTML size", `The HTML itself is ${kb(bytes)}.`,
    "Very large HTML is often caused by page builders and inline code.", "Remove unused sections, inline styles and scripts; consider a lighter theme.");
  const enc = (H.get("content-encoding") ?? "").toLowerCase();
  add("speed", "compression", "medium", /gzip|br|zstd|deflate/.test(enc) ? "pass" : "fail", "Text compression", enc ? `Pages are compressed with ${enc === "br" ? "Brotli" : enc}.` : "Pages are sent uncompressed.",
    "Compression typically makes HTML, CSS and JavaScript 70% smaller.", "Turn on gzip or Brotli compression in your hosting control panel or CDN.");
  add("speed", "blocking-js", "medium", tri(headScripts.length <= 1, headScripts.length <= 4), "Render-blocking scripts", headScripts.length ? `${plural(headScripts.length, "script")} in the page head must load before anything shows.` : "No scripts block the page from showing.",
    "Blocking scripts leave visitors staring at a blank screen.", "Add async or defer to scripts, or move them to the end of the page.", headScripts.map((s) => s.getAttribute("src") ?? ""));
  add("speed", "css-files", "low", tri(styleEls.length <= 3, styleEls.length <= 8), "Stylesheet files", `${plural(styleEls.length, "stylesheet")} loaded in the head.`,
    "Every stylesheet blocks rendering until it downloads.", "Combine stylesheets and remove ones from unused plugins.");
  const requests = uniqueAssets.length + 1;
  add("speed", "requests", "medium", tri(requests < 50, requests < 100), "Number of files", `The page loads at least ${requests} files (scripts, styles and images).`,
    "Each file is another request. Phones on slow connections feel this most.", "Remove unused plugins, combine files and lazy-load images.");
  add("speed", "big-images", "high", tri(bigImages.length === 0, bigImages.length <= 2), "Oversized images", bigImages.length ? `${plural(bigImages.length, "image")} over 300 KB. The largest is ${kb(bigImages[0].bytes)}.` : `No image over 300 KB${images.length ? "" : " (no images found)"}.`,
    "Huge photos are the #1 cause of slow small-business websites.", "Resize images to the size they display at and save them as WebP. Most photos can be under 150 KB.", bigImages.map((i) => `${kb(i.bytes)} · ${i.src}`));
  if (sizedImages.length >= 2)
    add("speed", "modern-images", "medium", tri(legacyImgs.length === 0 || modernImgs.length >= legacyImgs.length, modernImgs.length > 0), "Modern image formats", `${modernImgs.length} of ${sizedImages.length} images use modern formats (WebP, AVIF or SVG).`,
      "WebP and AVIF images are 25–50% smaller than JPEG/PNG at the same quality.", "Convert photos to WebP (most hosts and plugins can do this automatically).");
  if (imgInfo.length >= 6)
    add("speed", "lazy", "low", tri(lazyCount >= imgInfo.length / 3, lazyCount > 0), "Lazy-loading images", `${lazyCount} of ${imgInfo.length} images wait until you scroll to them.`,
      "Loading every image at once slows the first view of the page.", 'Add loading="lazy" to images below the first screen.');
  if (imgInfo.length)
    add("speed", "img-dimensions", "low", tri(unsized === 0, unsized <= imgInfo.length / 2), "Image sizes set (no jumping)", unsized ? `${unsized} of ${imgInfo.length} images have no width/height set.` : "Every image has its size set.",
      "Without sizes, content jumps around while images load, causing mis-taps.", "Add width and height attributes to images.");
  if (okAssets.length >= 3)
    add("speed", "caching", "medium", tri(cachedAssets.length >= okAssets.length * 0.7, cachedAssets.length >= okAssets.length * 0.3), "Browser caching", `${cachedAssets.length} of ${okAssets.length} files tell browsers to keep them for a day or more.`,
      "Good caching makes repeat visits and page-to-page browsing much faster.", "Set long cache lifetimes (Cache-Control: max-age) for images, CSS and JavaScript on your host or CDN.");
  add("speed", "third-party", "medium", tri(thirdParties.length <= 4, thirdParties.length <= 10), "Third-party services", thirdParties.length ? `Files load from ${plural(thirdParties.length, "other domain")}.` : "Everything loads from your own domain.",
    "Every outside service (fonts, widgets, trackers) adds its own delay and risk.", "Remove widgets and trackers you don't use; host fonts yourself.", thirdParties);
  if (google)
    add("speed", "lighthouse", "high", tri(google.score >= 90, google.score >= 50), "Google mobile speed score", `Google Lighthouse scored this page ${google.score}/100 on a simulated mid-range phone.`,
      "This is the lab test Google's own tools use.", "Fix the speed items above, starting with images and blocking scripts.");

  // SEO
  add("seo", "title", "high", !title ? "fail" : title.length >= 20 && title.length <= 60 ? "pass" : "warn", "Page title", title ? `"${title}" (${title.length} characters).` : "The page has no title.",
    "The title is the blue headline in Google results, the biggest single on-page ranking signal.", title.length > 60 ? "Shorten it to 50–60 characters so Google doesn't cut it off. Lead with your main service and city." : "Write a 50–60 character title with your main service, city and business name.");
  add("seo", "description", "high", !desc ? "fail" : tri(desc.length >= 70 && desc.length <= 160, desc.length >= 40 && desc.length <= 200), "Meta description", desc ? `${desc.length} characters: "${clip(desc, 160)}"` : "No meta description.",
    "This is the gray text under your title in Google. A good one gets more people to click.", "Write a 120–155 character summary with your service, location and a reason to click.");
  add("seo", "h1", "high", h1s.length === 1 ? "pass" : h1s.length === 0 ? "fail" : "warn", "Main heading (H1)", h1s.length ? `${plural(h1s.length, "H1 heading")}: ${h1s.map((h) => `"${h.text}"`).slice(0, 3).join(", ")}` : "No H1 heading on the page.",
    "The H1 tells Google and visitors what the page is about.", "Use exactly one H1 that says what you do and where.");
  add("seo", "structure", "low", h2s.length >= 2 && !skipped ? "pass" : "warn", "Heading structure", `${plural(h2s.length, "H2 subheading")}${skipped ? ", with some levels skipped" : ""}.`,
    "Clear subheadings help Google understand each section and help readers scan.", "Break content into sections with H2 subheadings, without skipping levels.");
  const noindex = /noindex/.test(robotsMeta) || /noindex/i.test(H.get("x-robots-tag") ?? "");
  add("seo", "indexable", "high", noindex ? "fail" : "pass", "Allowed in Google", noindex ? "The page tells search engines NOT to list it (noindex)." : "Search engines are allowed to list this page.",
    "A noindex tag hides the page from Google completely.", "Remove the noindex tag (in WordPress: Settings → Reading → uncheck 'Discourage search engines').");
  add("seo", "robots", blocksAll ? "high" : "low", blocksAll ? "fail" : robotsTxt ? "pass" : "warn", "robots.txt", blocksAll ? "robots.txt blocks search engines from the whole site." : robotsTxt ? "robots.txt found." : "No robots.txt file.",
    "robots.txt tells search engines what they may crawl.", blocksAll ? "Remove 'Disallow: /' from robots.txt." : "Add a simple robots.txt that allows crawling and links to your sitemap.");
  add("seo", "sitemap", "medium", sitemapOk ? "pass" : "fail", "XML sitemap", sitemapOk ? `Sitemap found${sitemapInRobots ? " and listed in robots.txt" : ""}.` : "No sitemap.xml found.",
    "A sitemap helps Google find and index all your pages faster.", "Create a sitemap.xml (most platforms and SEO plugins do this) and submit it in Google Search Console.");
  add("seo", "canonical", "medium", !canonical ? "warn" : canonical.hostname.replace(/^www\./, "") !== host.replace(/^www\./, "") ? "fail" : "pass", "Canonical URL", canonical ? `Points to ${canonical.toString()}` : "No canonical tag.",
    "The canonical tells Google which version of a page is the real one, avoiding duplicate content.", "Add a canonical link tag pointing to the page's own preferred address.");
  add("seo", "www", "medium", altConsistent ? "pass" : "warn", "One preferred address", altConsistent ? `${altHost} redirects to ${host} (or isn't used).` : `${altHost} and ${host} both show the site without redirecting.`,
    "If both www and non-www work separately, Google may split your ranking between them.", `Redirect ${altHost} to ${host} with a permanent (301) redirect.`);
  add("seo", "soft404", "low", !notFound ? "info" : soft404 ? "warn" : "pass", "Missing-page handling", !notFound ? "Couldn't test missing pages." : soft404 ? "A made-up address returns a normal page (status 200) instead of a 404." : `Missing pages correctly return a ${notFound.res.status} error.`,
    "Returning a real 404 stops Google indexing junk pages.", "Make your server return a 404 status for pages that don't exist.");
  add("seo", "schema", "medium", schemaTypes.size ? "pass" : "fail", "Structured data (schema)", schemaTypes.size ? `Found: ${[...schemaTypes].slice(0, 8).join(", ")}.` : "No structured data found.",
    "Schema lets Google show rich results: star ratings, hours, prices, FAQs and your business panel.", "Add LocalBusiness (or Organization) schema with your name, address, phone and hours.");
  add("seo", "open-graph", "low", og.title && og.image ? "pass" : og.title || og.image ? "warn" : "fail", "Social sharing preview", og.title && og.image ? "Open Graph title and image are set." : `Missing: ${[!og.title && "og:title", !og.desc && "og:description", !og.image && "og:image"].filter(Boolean).join(", ")}.`,
    "Controls how your link looks when shared on Facebook, LinkedIn, WhatsApp and iMessage.", "Add og:title, og:description and og:image (1200×630) tags.");
  add("seo", "twitter", "low", twitterCard ? "pass" : "warn", "X / Twitter card", twitterCard ? `Card type: ${twitterCard}.` : "No twitter:card tag.", "Makes shared links on X show a large image preview.", 'Add <meta name="twitter:card" content="summary_large_image">.');
  add("seo", "internal-links", "medium", tri(internal.size >= 8, internal.size >= 3), "Internal links", `${plural(internal.size, "link")} to other pages on your site.`,
    "Internal links help Google discover your pages and pass ranking power between them.", "Link to your key service, pricing and contact pages from the homepage and menus.");
  add("seo", "broken-links", "high", linkSample.length === 0 ? "info" : tri(broken.length === 0, broken.length <= 2), "Broken links", linkSample.length ? (broken.length ? `${plural(broken.length, "broken link")} out of ${linkSample.length} checked.` : `All ${linkSample.length} links we checked work.`) : "No links to check.",
    "Broken links frustrate visitors and signal a neglected site to Google.", "Fix or remove these links.", broken.map((b) => `${b.status} · ${b.url}`));
  add("seo", "alt-seo", "medium", !imgInfo.length ? "info" : tri(noAlt === 0, noAlt <= imgInfo.length / 4), "Image alt text", imgInfo.length ? `${imgInfo.length - noAlt} of ${imgInfo.length} images have alt text.` : "No images on the page.",
    "Alt text helps you appear in Google Images and describes images to blind visitors.", "Describe each meaningful image in a few words, e.g. 'Plumber fixing a kitchen sink in Austin'.");
  if (topWords.length && title)
    add("seo", "keyword-focus", "low", topWords.slice(0, 5).some((w) => title.toLowerCase().includes(w.word)) ? "pass" : "warn", "Title matches page content", `Most-used words: ${topWords.slice(0, 5).map((w) => w.word).join(", ")}.`,
      "When your title and content talk about the same thing, Google is more confident about what to rank you for.", "Make sure your main service words appear in both the title and the page text.");
  add("seo", "favicon", "low", favicon ? "pass" : "warn", "Favicon", favicon ? "Favicon found." : "No favicon.", "The little icon shows in browser tabs, bookmarks and Google's mobile results.", "Add a favicon (a square version of your logo).");
  add("seo", "tech-basics", "low", doctype && charset ? "pass" : "warn", "Doctype and character set", doctype && charset ? "HTML5 doctype and character set declared." : `Missing: ${[!doctype && "HTML5 doctype", !charset && "character set"].filter(Boolean).join(", ")}.`,
    "Without these, browsers can show garbled characters or render in an old mode.", "Start the page with <!DOCTYPE html> and <meta charset=\"utf-8\">.");
  if (hreflangs) add("seo", "hreflang", "low", "info", "Language versions", `${plural(hreflangs, "hreflang tag")} for other languages or regions.`, "Tells Google which version to show to which country.");

  // MOBILE & ACCESSIBILITY
  add("mobile", "viewport", "high", /width\s*=\s*device-width/i.test(viewport) ? "pass" : "fail", "Mobile-friendly setup", viewport ? `Viewport: ${viewport}` : "No viewport tag. Phones will show a tiny desktop version.",
    "Over 60% of small-business visits are on phones. Without this the site is unusable on mobile.", 'Add <meta name="viewport" content="width=device-width, initial-scale=1">, and use a responsive design.');
  add("mobile", "zoom", "low", zoomLocked ? "warn" : "pass", "Pinch-to-zoom", zoomLocked ? "Zooming is disabled." : "Visitors can zoom in.", "People with poor eyesight need to zoom.", "Remove user-scalable=no and maximum-scale=1 from the viewport tag.");
  add("mobile", "alt", "medium", !imgInfo.length ? "info" : tri(noAlt === 0, noAlt <= imgInfo.length / 4), "Images described for screen readers", imgInfo.length ? (noAlt ? `${noAlt} of ${imgInfo.length} images have no alt attribute.` : "Every image has an alt attribute.") : "No images.",
    "Blind and low-vision visitors hear alt text instead of seeing the image.", "Add alt text to every image (use alt=\"\" for purely decorative ones).", imgInfo.filter((i) => i.alt === null && i.src).map((i) => i.src));
  add("mobile", "labels", "medium", !inputs.length ? "info" : unlabeled ? "fail" : "pass", "Form fields have labels", inputs.length ? (unlabeled ? `${unlabeled} of ${inputs.length} form fields have no label.` : `All ${inputs.length} form fields are labelled.`) : "No form fields.",
    "Unlabelled fields can't be used with screen readers and hurt form completion.", "Give every input a visible <label> (or at least an aria-label).");
  add("mobile", "link-names", "medium", tri(emptyLinks === 0, emptyLinks <= 3), "Links say where they go", emptyLinks ? `${plural(emptyLinks, "link")} with no readable text (often icon-only links).` : "Every link has readable text.",
    "Screen readers announce empty links as just 'link'.", "Add text or an aria-label to icon links (e.g. aria-label=\"Facebook\").");
  add("mobile", "button-names", "low", nameless ? "warn" : "pass", "Buttons have names", nameless ? `${plural(nameless, "button")} with no text or label.` : "All buttons have names.", "Unnamed buttons are confusing for screen-reader users.", "Add text or an aria-label to every button.");
  add("mobile", "lang", "low", lang ? "pass" : "warn", "Page language set", lang ? `Language: ${lang}.` : "No language declared.", "Screen readers and translation tools rely on it.", 'Add lang="en" to the <html> tag.');
  add("mobile", "landmarks", "low", hasMain ? "pass" : "warn", "Page landmarks", hasMain ? "The main content area is marked up." : "No <main> landmark.", "Landmarks let keyboard and screen-reader users jump straight to the content.", "Wrap the main content in a <main> element.");
  if (root.querySelectorAll("iframe").length)
    add("mobile", "iframes", "low", iframesNoTitle ? "warn" : "pass", "Embedded content titled", iframesNoTitle ? `${plural(iframesNoTitle, "embed")} (maps, videos) without a title.` : "All embeds have titles.", "Screen readers announce embeds by their title.", "Add a title attribute to each iframe, e.g. title=\"Map to our office\".");
  add("mobile", "legacy", "medium", legacy ? "fail" : "pass", "Modern web code", legacy ? "Outdated code found (Flash, frames or old HTML tags)." : "No outdated web technology found.", "Old tech doesn't work on phones and signals an unmaintained site.", "Rebuild the affected sections with modern HTML and CSS.");

  // SECURITY
  add("security", "https", "high", https ? "pass" : "fail", "Secure connection (HTTPS)", https ? "The site loads over HTTPS." : "The site loads over plain HTTP.",
    "Browsers label HTTP sites 'Not secure', which scares customers away. Google also ranks HTTPS higher.", "Install a free SSL certificate (Let's Encrypt; most hosts do it in one click) and redirect HTTP to HTTPS.");
  if (https)
    add("security", "ssl", "high", !ssl ? "info" : !ssl.valid ? "fail" : tri(ssl.daysLeft > 30, ssl.daysLeft > 7), "SSL certificate", ssl ? `${ssl.valid ? "Valid" : `Invalid (${ssl.error})`} certificate from ${ssl.issuer}, expires ${ssl.validTo} (${ssl.daysLeft} days left), using ${ssl.protocol}.` : "Couldn't read the certificate.",
      "An expired or invalid certificate shows visitors a full-page security warning.", "Renew the certificate, or turn on auto-renewal with your host.");
  add("security", "http-redirect", "medium", httpRedirects ? "pass" : "fail", "HTTP redirects to HTTPS", httpRedirects ? "Visitors typing http:// are sent to the secure version." : "The insecure http:// version doesn't redirect to https://.",
    "Without the redirect, some visitors and old links land on the insecure version.", "Add a permanent 301 redirect from HTTP to HTTPS.");
  const mixed = https ? root.querySelectorAll("img[src^='http:'],script[src^='http:'],iframe[src^='http:'],link[href^='http:'][rel=stylesheet],source[src^='http:']").map((e) => e.getAttribute("src") ?? e.getAttribute("href") ?? "") : [];
  add("security", "mixed", "medium", mixed.length ? "fail" : "pass", "No insecure content", mixed.length ? `${plural(mixed.length, "file")} load over insecure http://.` : "All files load securely.", "Mixed content triggers browser warnings and broken padlocks.", "Change these links to https://.", mixed);
  const hdr = (n: string) => H.get(n);
  const csp = hdr("content-security-policy");
  add("security", "hsts", "low", hdr("strict-transport-security") ? "pass" : "warn", "HSTS header", hdr("strict-transport-security") ? "Browsers are told to always use HTTPS." : "Missing Strict-Transport-Security.", "Stops attackers downgrading visitors to an insecure connection.", "Add the Strict-Transport-Security header on your server or CDN.");
  add("security", "nosniff", "low", /nosniff/i.test(hdr("x-content-type-options") ?? "") ? "pass" : "warn", "X-Content-Type-Options", hdr("x-content-type-options") ? "Set." : "Missing.", "Prevents browsers being tricked into running files as code.", "Add X-Content-Type-Options: nosniff.");
  add("security", "framing", "low", hdr("x-frame-options") || /frame-ancestors/i.test(csp ?? "") ? "pass" : "warn", "Clickjacking protection", hdr("x-frame-options") || csp ? "The site can't be framed by other sites." : "Other sites could embed yours in a frame.", "Stops your site being hidden inside a malicious page.", "Add X-Frame-Options: SAMEORIGIN.");
  add("security", "csp", "low", csp ? "pass" : "warn", "Content Security Policy", csp ? "A Content-Security-Policy is set." : "No Content-Security-Policy.", "Limits damage if malicious code ever gets onto the page.", "Add a Content-Security-Policy header (start with a report-only policy).");
  add("security", "referrer", "low", hdr("referrer-policy") ? "pass" : "warn", "Referrer-Policy", hdr("referrer-policy") ? `Set to ${hdr("referrer-policy")}.` : "Not set.", "Controls what your URLs reveal to other sites.", "Add Referrer-Policy: strict-origin-when-cross-origin.");
  const leak = /\d/.test(server) || !!powered || !!wpVer;
  add("security", "version-leak", "low", leak ? "warn" : "pass", "Software versions hidden", leak ? `Your site reveals: ${[/\d/.test(server) && `server "${server}"`, powered && `"${powered}"`, wpVer && `WordPress ${wpVer}`].filter(Boolean).join(", ")}.` : "No software versions exposed.",
    "Published version numbers make it easier for attackers to find known weaknesses.", "Hide server and platform version numbers in your host or security plugin settings.");
  if (jqVer) {
    const [maj, min] = jqVer.split(".").map(Number);
    const old = maj < 3 || (maj === 3 && min < 5);
    add("security", "jquery", "medium", old ? "fail" : "pass", "jQuery version", `jQuery ${jqVer} detected.`, "jQuery versions before 3.5 have known security vulnerabilities.", "Update jQuery (or the theme/plugin that bundles it) to the latest version.");
  }
  add("security", "noopener", "low", unsafeBlank ? "warn" : "pass", "Safe external links", unsafeBlank ? `${plural(unsafeBlank, "link")} open a new tab without rel="noopener".` : "Links opening new tabs are safe.", "Without noopener, the other site can redirect your tab.", 'Add rel="noopener" to links with target="_blank".');
  const insecureForms = forms.filter((f) => /^http:/i.test(f.getAttribute("action") ?? "")).length;
  if (forms.length) add("security", "forms", "medium", insecureForms ? "fail" : "pass", "Forms submit securely", insecureForms ? `${plural(insecureForms, "form")} send data over insecure http://.` : "Forms submit securely.", "Customer details sent over HTTP can be intercepted.", "Point form actions to https:// addresses.");

  // BUSINESS & LEADS
  const telLinks = anchors.filter((a) => /^tel:/i.test(a.getAttribute("href") ?? "")).length;
  add("business", "phone", "high", phones.size ? "pass" : "fail", "Phone number visible", phones.size ? `Found: ${[...phones].slice(0, 3).join(", ")}.` : "No phone number found on the page.", "Many customers, especially for local services, want to call before they buy.", "Show your phone number in the header and footer.");
  add("business", "tap-to-call", "medium", telLinks ? "pass" : "fail", "Tap-to-call link", telLinks ? `${plural(telLinks, "tap-to-call link")}.` : "Phone visitors can't call with one tap.", "Mobile visitors expect to tap a number to call.", 'Wrap your phone number in a link: <a href="tel:+15551234567">.');
  add("business", "contact", "high", forms.length || emails.size ? "pass" : "fail", "Contact form or email", forms.length || emails.size ? `${forms.length ? plural(forms.length, "form") : ""}${forms.length && emails.size ? " and " : ""}${emails.size ? `email ${[...emails][0]}` : ""} found.` : "No contact form or email address on the page.",
    "If visitors can't reach you instantly, they go to a competitor.", "Add a short contact form (name, email/phone, message) on the homepage or a clear Contact page.");
  add("business", "cta", "high", tri(ctas.size >= 2, ctas.size === 1), "Clear calls to action", ctas.size ? `Buttons and links like: ${[...ctas].slice(0, 6).map((c) => `"${c}"`).join(", ")}.` : "No clear 'call / book / get a quote' buttons found.",
    "Visitors need to be told what to do next. Clear buttons turn visits into inquiries.", "Add a prominent button like 'Get a free quote' or 'Book now' near the top of the page.");
  add("business", "address", "medium", address ? "pass" : "warn", "Business address", address ? `Found: ${address}` : "No street address found on the page.", "Your address builds trust and is a key local-SEO signal (it should match your Google Business Profile).", "Show your address (or service area) in the footer, matching your Google listing exactly.");
  add("business", "map", "low", hasMap ? "pass" : "warn", "Map or directions", hasMap ? "Links to or embeds a map." : "No map or directions link.", "Helps local customers find you and reinforces your location to Google.", "Embed a Google Map or link to your Google Business Profile.");
  add("business", "hours", "low", hours ? "pass" : "warn", "Opening hours", hours ? "Opening hours found." : "No opening hours found.", "'Are they open now?' is one of the top questions local customers have.", "List your hours, and add them to your schema and Google Business Profile.");
  add("business", "local-schema", "medium", localSchema ? "pass" : "fail", "Business details for Google", localSchema ? "LocalBusiness/Organization schema found." : "No LocalBusiness or Organization schema.", "Helps Google connect your site to your Google Business Profile and map listing.", "Add LocalBusiness schema with name, address, phone, hours and logo.");
  add("business", "trust", "medium", reviews ? "pass" : "warn", "Reviews and testimonials", reviews ? "Reviews, ratings or testimonials are mentioned." : "No reviews or testimonials found.", "Over 90% of people read reviews before choosing a local business.", "Add 3–5 real customer reviews with names, or embed your Google reviews.");
  add("business", "social", "low", socials.size ? "pass" : "warn", "Social profiles linked", socials.size ? `Links to ${[...socials].join(", ")}.` : "No social media links.", "Active social profiles add trust and help Google confirm your business.", "Link to your Facebook, Instagram, LinkedIn or Yelp profiles.");
  const analytics = tech.filter((t) => t.kind === "Analytics").map((t) => t.name);
  add("business", "analytics", "medium", analytics.length ? "pass" : "fail", "Visitor analytics", analytics.length ? `Installed: ${analytics.join(", ")}.` : "No analytics found.", "Without analytics you can't see how many people visit or which pages bring inquiries.", "Install Google Analytics 4 (free) and connect Google Search Console.");
  add("business", "privacy", "low", privacy ? "pass" : "warn", "Privacy policy", privacy ? "Privacy policy linked." : "No privacy policy link.", "Required by law in many places if you collect any personal data (including contact forms and analytics).", "Add a privacy policy page and link it in the footer.");
  add("business", "fresh", "low", !copyright ? "info" : Number(copyright) >= year - 1 ? "pass" : "warn", "Site looks up to date", copyright ? `Copyright year: ${copyright}.` : "No copyright year found.", "An old copyright year makes visitors wonder if you're still in business.", "Update the footer year, ideally automatically.");

  // CONTENT
  add("content", "words", "medium", tri(words >= 300, words >= 150), "Amount of text", `About ${words} words on the page.`, "Thin pages rarely rank. Google needs text to understand what you offer and where.", "Aim for 300–800 words describing your services, area, process and why customers choose you.");
  add("content", "readability", "low", readingEase === null ? "info" : tri(readingEase >= 50, readingEase >= 30), "Readability", readingEase === null ? "Not enough text to measure." : `Reading-ease score ${readingEase}/100: ${readingLabel.toLowerCase()}.`,
    "Plain, short sentences convert better. Most customers skim.", "Use shorter sentences, everyday words and bullet points.");
  add("content", "text-ratio", "low", tri(textRatio >= 10, textRatio >= 4), "Text vs code", `${textRatio}% of the HTML is readable text.`, "A very low ratio usually means heavy page-builder code and thin content.", "Add more useful text and remove unused code.");
  add("content", "sections", "low", tri(h2s.length >= 3, h2s.length >= 1), "Scannable sections", `${plural(h2s.length, "section heading")}.`, "Visitors scan before they read. Headings guide them to what they need.", "Split content into clear sections (services, about, reviews, FAQ, contact).");
  add("content", "placeholder", "high", lorem ? "fail" : "pass", "No placeholder text", lorem ? "'Lorem ipsum' placeholder text found." : "No placeholder text.", "Placeholder text looks unfinished and unprofessional.", "Replace all placeholder text with real content.");
  add("content", "finished", "high", construction ? "fail" : "pass", "Site looks finished", construction ? "The page says it's under construction or coming soon." : "The site looks live and finished.", "'Coming soon' pages lose customers and won't rank.", "Publish at least a simple one-page site with your services and contact details.");
  add("content", "faq", "low", /faq|frequently asked/i.test(textAll) || schemaTypes.has("FAQPage") ? "pass" : "warn", "Answers common questions", /faq|frequently asked/i.test(textAll) ? "An FAQ section was found." : "No FAQ section.", "FAQs answer objections, and can appear directly in Google and AI answers.", "Add 4–6 common customer questions with short answers.");

  /* ---- scoring ---- */
  const W: Record<Impact, number> = { high: 3, medium: 2, low: 1 };
  const V: Record<Status, number> = { pass: 1, warn: 0.5, fail: 0, info: 0 };
  const scores = Object.fromEntries(
    CATS.map((c) => {
      const cs = checks.filter((x) => x.cat === c && x.status !== "info");
      const tot = cs.reduce((a, x) => a + W[x.impact], 0);
      let s = tot ? Math.round((100 * cs.reduce((a, x) => a + W[x.impact] * V[x.status], 0)) / tot) : 100;
      if (c === "speed" && google) s = Math.round(s * 0.5 + google.score * 0.5);
      return [c, s];
    }),
  ) as Record<Cat, number>;
  const weights: Record<Cat, number> = { speed: 1.2, seo: 1.3, mobile: 1, security: 1, business: 1.2, content: 0.8 };
  const overall = Math.round(CATS.reduce((a, c) => a + scores[c] * weights[c], 0) / CATS.reduce((a, c) => a + weights[c], 0));
  const grade = overall >= 90 ? "A" : overall >= 80 ? "B" : overall >= 70 ? "C" : overall >= 55 ? "D" : "F";
  // Most important problems first: impact outranks fail/warn; passes and info last.
  const rank = (c: Check) => (c.status === "pass" ? -10 : c.status === "info" ? -20 : W[c.impact] * 2 + (c.status === "fail" ? 1 : 0));
  checks.sort((a, b) => rank(b) - rank(a));

  const displayUrl = final.toString().replace(/^https?:\/\//, "").replace(/\/$/, "");
  return {
    url: final.toString(),
    host: host.replace(/^www\./, ""),
    checkedAt: new Date().toISOString(),
    title,
    overall,
    grade,
    scores,
    counts: {
      pass: checks.filter((c) => c.status === "pass").length,
      warn: checks.filter((c) => c.status === "warn").length,
      fail: checks.filter((c) => c.status === "fail").length,
      total: checks.filter((c) => c.status !== "info").length,
    },
    checks,
    tech,
    serp: { title: title || host, url: displayUrl, desc: desc || clip(textAll, 160), titleCut: title.length > 60, descCut: desc.length > 160 },
    social: { title: og.title || title, desc: og.desc || desc, image: abs(og.image)?.toString() ?? "", site: og.site || host },
    headings: headings.slice(0, 40),
    timing: { ttfb, download: total, redirects: hops },
    resources: [...byKind.entries()].map(([kind, v]) => ({ kind, ...v })),
    weight,
    thirdParties,
    images: images.slice(0, 12),
    imageCount: imgInfo.length,
    links: { internal: internal.size, external: external.size, checked: linkSample.length, broken },
    security: {
      headers: [
        ["strict-transport-security", "HSTS"],
        ["content-security-policy", "Content-Security-Policy"],
        ["x-frame-options", "X-Frame-Options"],
        ["x-content-type-options", "X-Content-Type-Options"],
        ["referrer-policy", "Referrer-Policy"],
        ["permissions-policy", "Permissions-Policy"],
      ].map(([name, label]) => ({ name, label, value: H.get(name) ? clip(H.get(name)!, 80) : null })),
      ssl: ssl ? { valid: ssl.valid, issuer: ssl.issuer, validTo: ssl.validTo, daysLeft: ssl.daysLeft, protocol: ssl.protocol } : null,
    },
    content: { words, readingEase, readingLabel, sentences, topWords },
    business: { phones: [...phones].slice(0, 4), emails: [...emails].slice(0, 3), socials: [...socials], ctas: [...ctas].slice(0, 8), address, hasMap, analytics },
    schemaTypes: [...schemaTypes],
    google,
  };
}
