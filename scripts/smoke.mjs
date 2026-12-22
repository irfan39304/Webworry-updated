// Checks a running copy of the site: every sitemap page and every internal link loads, and each page has the basics.
// Usage: npm run build && npm start, then in another terminal: npm run smoke   (or: npm run smoke -- https://webworry.com)
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const problems = [];
const ids = new Map(); // path -> element ids on that page
const links = new Map(); // link -> page it was found on

const pool = async (items, n, fn) => {
  const queue = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (queue.length) await fn(queue.shift()); }));
};
const strip = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").trim();

async function visit(path, inSitemap) {
  const res = await fetch(base + path);
  if (!res.ok) return problems.push(`${path} answered ${res.status}${links.has(path) ? ` (linked from ${links.get(path)})` : ""}`);
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) return;
  const html = (await res.text()).replace(/<script[\s\S]*?<\/script>/g, "");
  ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="(\/[^"]*|#[^"]*)"/g)) {
    const link = strip(href.startsWith("#") ? path + href : href);
    if (!links.has(link)) links.set(link, path);
  }
  if (!inSitemap) return;
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${path} has ${h1} h1 headings`);
  const title = strip(html.match(/<title>([^<]*)/)?.[1] ?? "");
  if (!title || title.length > 65) problems.push(`${path} title is ${title.length} characters`);
  const desc = strip(html.match(/<meta name="description" content="([^"]*)/)?.[1] ?? "");
  if (desc.length < 50 || desc.length > 165) problems.push(`${path} description is ${desc.length} characters`);
  if (/<img(?![^>]*\salt=)[^>]*>/.test(html)) problems.push(`${path} has an image without alt text`);
}

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!pages.length) problems.push("the sitemap is empty");
await pool(pages, 6, (p) => visit(p, true));

const seen = new Set(pages);
const extra = [...new Set([...links.keys()].map((l) => l.split("#")[0] || "/"))].filter((p) => !seen.has(p));
await pool(extra, 6, (p) => visit(p, false));

for (const [link, from] of links) {
  const [path, hash] = link.split("#");
  if (hash && ids.has(path || "/") && !ids.get(path || "/").has(hash)) problems.push(`${link} points to a section that doesn't exist (linked from ${from})`);
}

console.log(`Checked ${pages.length} sitemap pages and ${links.size} internal links on ${base}`);
if (problems.length) {
  console.error(problems.map((p) => `  ✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log("  ✓ No problems found");
