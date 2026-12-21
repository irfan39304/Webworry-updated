import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import tls from "node:tls";

/** Network helpers for the website audit. Every request is checked so it can only reach the public internet. */

export class UserError extends Error {}

export const UA =
  "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36 WebWorryChecker/2.0";

function privateIp(ip: string): boolean {
  if (isIP(ip) === 6) {
    const v = ip.toLowerCase();
    if (v.startsWith("::ffff:")) return privateIp(v.slice(7));
    return v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80");
  }
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224
  );
}

const dnsCache = new Map<string, Promise<void>>();

export function assertPublic(u: URL): Promise<void> {
  if (!["http:", "https:"].includes(u.protocol)) return Promise.reject(new UserError("Please enter a normal website address (http or https)."));
  if (u.port && !["80", "443"].includes(u.port)) return Promise.reject(new UserError("Please enter a normal website address without a port number."));
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host) || !host.includes(".") || /\.(local|internal|localhost)$/i.test(host))
    return Promise.reject(new UserError("Please enter a public website address, like yourbusiness.com"));
  let p = dnsCache.get(host);
  if (!p) {
    p = lookup(host, { all: true }).then(
      (addrs) => {
        if (!addrs.length || addrs.some((a) => privateIp(a.address))) throw new UserError("Please enter a public website address, like yourbusiness.com");
      },
      () => {
        throw new UserError("We couldn't find that website. Check the address is spelled right.");
      },
    );
    dnsCache.set(host, p);
    if (dnsCache.size > 500) dnsCache.delete(dnsCache.keys().next().value!);
  }
  return p;
}

export type Fetched = { res: Response; url: URL; hops: string[]; ttfb: number; total: number; body: string; bytes: number };

/** Fetch with manual redirects (each hop re-checked), a timeout and a size cap. */
export async function safeFetch(
  start: string,
  opts: { method?: "GET" | "HEAD"; timeout?: number; maxBytes?: number } = {},
): Promise<Fetched> {
  let url = new URL(start);
  const hops: string[] = [];
  const t0 = Date.now();
  const method = opts.method ?? "GET";
  for (let i = 0; i < 7; i++) {
    await assertPublic(url);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeout ?? 15000);
    try {
      const res = await fetch(url, {
        method,
        redirect: "manual",
        signal: ctrl.signal,
        headers: {
          "user-agent": UA,
          accept: "text/html,application/xhtml+xml,*/*;q=0.8",
          "accept-encoding": "gzip, deflate, br",
          "accept-language": "en-US,en;q=0.9",
        },
      });
      const loc = res.headers.get("location");
      if (res.status >= 300 && res.status < 400 && loc) {
        hops.push(url.toString());
        url = new URL(loc, url);
        await res.body?.cancel().catch(() => {});
        continue;
      }
      const ttfb = Date.now() - t0;
      let body = "";
      let bytes = 0;
      if (method === "GET" && res.body) {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        const max = opts.maxBytes ?? 4 * 1024 * 1024;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          body += dec.decode(value, { stream: true });
          if (bytes > max) {
            await reader.cancel().catch(() => {});
            break;
          }
        }
      }
      return { res, url, hops, ttfb, total: Date.now() - t0, body, bytes };
    } finally {
      clearTimeout(timer);
    }
  }
  throw new UserError("That website redirects too many times.");
}

export type AssetInfo = { url: string; status: number; size: number; type: string; cache: string; ok: boolean; error?: string };

/** Lightweight status/size probe: HEAD first, falling back to a tiny GET for servers that don't support HEAD. */
export async function probe(u: string, timeout = 6000): Promise<AssetInfo> {
  const read = (r: Fetched) => ({
    url: u,
    status: r.res.status,
    size: Number(r.res.headers.get("content-length") ?? 0) || r.bytes,
    type: (r.res.headers.get("content-type") ?? "").split(";")[0],
    cache: r.res.headers.get("cache-control") ?? "",
    ok: r.res.ok,
  });
  try {
    const r = await safeFetch(u, { method: "HEAD", timeout });
    if (r.res.status === 405 || r.res.status === 501 || (r.res.ok && !r.res.headers.get("content-length"))) {
      const g = await safeFetch(u, { timeout, maxBytes: 3 * 1024 * 1024 });
      return read(g);
    }
    return read(r);
  } catch (e) {
    return { url: u, status: 0, size: 0, type: "", cache: "", ok: false, error: (e as Error).name === "AbortError" ? "timeout" : "unreachable" };
  }
}

/** Run async jobs with a concurrency limit. */
export async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) {
        const k = i++;
        out[k] = await fn(items[k]);
      }
    }),
  );
  return out;
}

export type SslInfo = { valid: boolean; issuer: string; validTo: string; daysLeft: number; protocol: string; error?: string };

/** Read the site's SSL certificate (issuer, expiry, TLS version). */
export async function sslInfo(host: string): Promise<SslInfo | null> {
  try {
    await assertPublic(new URL(`https://${host}/`));
  } catch {
    return null;
  }
  return new Promise((resolve) => {
    const sock = tls.connect({ host, port: 443, servername: host, timeout: 6000, rejectUnauthorized: false }, () => {
      const c = sock.getPeerCertificate();
      const to = c?.valid_to ? new Date(c.valid_to) : null;
      resolve({
        valid: sock.authorized,
        issuer: (c?.issuer?.O as string) || (c?.issuer?.CN as string) || "Unknown",
        validTo: to ? to.toISOString().slice(0, 10) : "",
        daysLeft: to ? Math.floor((to.getTime() - Date.now()) / 86400000) : 0,
        protocol: sock.getProtocol() ?? "",
        error: sock.authorized ? undefined : String(sock.authorizationError ?? ""),
      });
      sock.end();
    });
    sock.on("timeout", () => {
      sock.destroy();
      resolve(null);
    });
    sock.on("error", () => resolve(null));
  });
}
