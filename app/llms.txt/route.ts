import { runningCostsText } from "@/lib/runningCosts";
import { designs } from "@/lib/designs";
import { industries } from "@/lib/industries";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { faqs, marketCheckedOn, marketCols, marketRows, marketSources, packages } from "@/lib/content";
import { site } from "@/lib/site";
import { competitors, pricesChecked } from "@/lib/compare";

export const dynamic = "force-static";

/** /llms.txt — a plain-language map of the site for AI assistants and answer engines. */
export function GET() {
  const L: string[] = [];
  L.push(`# ${site.name}`, "");
  L.push(`> ${site.description} Based in Pakistan, serving clients worldwide with a primary focus on small businesses and startups in the United States. Prices are in USD.`, "");
  L.push("## Key facts");
  L.push(`- Starter website from $${site.startingPrice} (exact price and scope fixed in writing before payment; domain and hosting are separate: ${runningCostsText}).`);
  for (const p of packages) L.push(`- ${p.name}: $${p.price} — ${p.blurb}`);
  L.push(`- Typical turnaround: ${site.turnaround}. Reply time: ${site.replyTime}.`);
  L.push(`- Contact: ${site.email} · WhatsApp ${site.phone} · ${site.url}/contact`, "");
  L.push(`## How WebWorry compares (typical 2026 US market ranges, checked ${marketCheckedOn})`);
  L.push(`| | ${marketCols.join(" | ")} |`, `|---|${marketCols.map(() => "---").join("|")}|`);
  for (const r of marketRows) L.push(`| ${r.label} | ${r.v.join(" | ")} |`);
  L.push(`Sources: ${marketSources.map((s) => `${s.name} (${s.url})`).join("; ")}`, "");
  L.push("## Frequently asked questions");
  for (const f of faqs) L.push(`### ${f.q}`, f.a, "");
  L.push("## Services");
  for (const s of services) L.push(`- [${s.name}](${site.url}/services/${s.slug}): ${s.metaDescription}`);
  L.push("", "## Websites by industry");
  for (const i of industries) L.push(`- [${i.name}](${site.url}/websites-for/${i.slug}): ${i.short}`);
  L.push("", "## Ready-made themes");
  for (const d of designs) L.push(`- [${d.name}](${site.url}/designs/${d.slug})`);
  L.push("", "## Guides");
  for (const p of posts) L.push(`- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`);
  L.push("", `## Comparisons (builder prices checked ${pricesChecked})`);
  for (const c of competitors) L.push(`- [WebWorry vs ${c.name}](${site.url}/compare/${c.slug}): ${c.verdict}`);
  L.push("", "## Free tools");
  L.push(`- [Free website checker](${site.url}/free-website-checker): a free 70+ point website audit: speed, SEO, mobile, security, leads and content, with a detailed report.`);
  L.push("", "## Key pages");
  L.push(`- [The $100 website](${site.url}/100-dollar-website)`, `- [Pricing](${site.url}/pricing)`, `- [Web design for US businesses](${site.url}/website-design-usa)`, `- [About](${site.url}/about)`, `- [Sitemap](${site.url}/sitemap.xml)`, "");
  return new Response(L.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
