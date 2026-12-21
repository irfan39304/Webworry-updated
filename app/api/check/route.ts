import { NextResponse } from "next/server";
import { runAudit } from "@/lib/audit/run";
import { UserError } from "@/lib/audit/net";

/**
 * Free website audit API. Our server opens the visitor's page and runs ~70 checks across speed, SEO,
 * mobile & accessibility, security, leads & local, and content. No API key or third-party quota needed.
 * Nothing is stored. Optional: set PSI_API_KEY to add Google Lighthouse lab data to the speed section.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Light per-instance rate limit.
const hits = new Map<string, { n: number; reset: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || h.reset < now) {
    hits.set(ip, { n: 1, reset: now + 10 * 60 * 1000 });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  return ++h.n > 15;
}

export async function GET(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "You've run a lot of checks. Please wait a few minutes and try again." }, { status: 429 });

  const url = new URL(req.url).searchParams.get("url")?.trim() ?? "";
  if (!url) return NextResponse.json({ error: "Please enter a website address, like yourbusiness.com" }, { status: 400 });

  try {
    const report = await runAudit(url);
    return NextResponse.json(report, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    if (!(e instanceof UserError)) console.error("checker", e);
    const msg = e instanceof UserError ? e.message : "Something went wrong running the check. Please try again.";
    return NextResponse.json({ error: msg }, { status: 422 });
  }
}
