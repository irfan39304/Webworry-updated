# WebWorry SEO playbook (USA focus)

## 1. Be realistic about keywords

| Tier | Example keywords | Reality |
|---|---|---|
| Head terms | "web development", "software development", "web design" | Dominated by Clutch, Wix, Shopify, big agencies. Realistically 12–24+ months of content and links. Don't expect rankings in the first months. |
| Mid-tail | "web development company for small business", "custom software development for startups", "ecommerce website development" | Winnable over 6–12 months with strong pillar pages + links. |
| **Long-tail (your hook)** | "$100 website", "cheap website design for small business", "affordable web design usa", "website design for restaurants from $100" | **Best opportunity.** Lower competition, buyers with clear intent. Start here. |

The site is structured for all three tiers. Don't chase head terms first; they will come as the long-tail pages earn links and authority.

## 2. Keyword → page map (already built)

| Page | Primary keyword |
|---|---|
| `/` | web development & website design from $100 |
| `/100-dollar-website` | $100 website / cheap website design |
| `/pricing` | website design pricing / website packages |
| `/designs`, `/designs/[slug]` | website design templates / [industry] website design |
| `/services/web-development` | web development company |
| `/services/software-development` | custom software development |
| `/services/web-app-development` | web application / SaaS / MVP development |
| `/services/website-design` | website design services small business |
| `/services/ecommerce-development` | ecommerce website development |
| `/services/website-redesign` | website redesign services |
| `/services/seo-services` | SEO-friendly web development |
| `/services/landing-page-design` | landing page design |
| `/websites-for/[industry]` | website design for [restaurants / salons / plumbers…] |
| `/website-design-usa` | web design for small businesses USA |
| `/blog/*` | informational long-tail (cost, checklist, local SEO…) |

Internal linking is automatic: every service, industry, design and article links to related pages (see `lib/links.ts`). When you add a page, add it to the relevant `related*` arrays.

## 3. First 30 days (do these in order)
1. Deploy, point `webworry.com` at it, confirm HTTPS.
2. Verify in **Google Search Console** and **Bing Webmaster Tools**; submit `/sitemap.xml`.
3. Create a **Google Business Profile** only if you have a legitimate business address you can verify. **Never use a fake US address.** Service-area or Pakistan-based profile is fine and honest.
4. Create profiles on directories where web studios are found: Clutch, GoodFirms, DesignRush, Upwork, Fiverr, LinkedIn company page. Use the exact same name/description/URL everywhere.
5. Run PageSpeed Insights on `/`, `/designs`, `/services/web-development`; fix anything red.
6. Add your **real** first reviews (see section 5).

## 4. Content plan (the main ranking lever)
- Publish **1–2 articles per week** for 6 months. Add them in `lib/posts.ts`.
- Ideas: "website cost for [restaurants/salons/plumbers]", "Wix vs custom website for small business", "how to get your business on Google Maps", "website checklist for [industry]", "ADA accessibility basics for small business websites", "case studies" (once you have real clients).
- Each article should answer one search question thoroughly (800–1,500 words), link to 2–3 service/industry pages, and end with a CTA.
- Do **not** mass-produce city/state pages with near-identical text (Google treats these as doorway pages). Only add a location page if you can write genuinely useful, unique content for it.

## 5. Trust & reviews (for the USA market)
- Get 3–5 real pilot clients: offer a heavily discounted or free site to local businesses in exchange for an honest review and permission to show the work.
- Ask every client for a Google review / Clutch review; add them to `testimonials` in `lib/content.ts`.
- Replace the abstract design previews with real project screenshots as soon as you can.
- **Never publish fake reviews.** The FTC's 2024 rule allows civil penalties; Google and Clutch also remove them.

## 6. Links (authority)
- Guest posts and expert quotes on small-business, marketing and startup blogs.
- Local chambers of commerce, startup communities, small-business forums (add value, don't spam).
- Free tools/resources people link to: a website cost calculator, a launch checklist PDF.
- Partner with complementary freelancers (copywriters, photographers, marketers) for referrals and links.

## 7. Technical SEO already in place
Server-rendered pages, one H1 per page, canonical + `en-US` hreflang, sitemap, robots, RSS feed, Open Graph image, JSON-LD (Organization, WebSite, ProfessionalService, Service, Offer, FAQPage, BreadcrumbList, BlogPosting, ItemList), mobile-first CSS, fast fonts, no render-blocking scripts.

## 8. Targeting the USA from Pakistan
- Keep US English, USD pricing and US-style examples (done).
- State your location honestly (done); it builds trust and avoids "hidden offshore" objections.
- Offer calls in US business hours; reply fast on WhatsApp/email.
- Make payment simple for Americans (Stripe, PayPal, Wise). Confirm the options in your quote.
- Consider a US phone/virtual number and a verified US business listing only if you can do so legitimately.

---

## v4 checklist (do these once the site is live)

1. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`, redeploy, verify in Search Console and Bing Webmaster Tools, submit `https://webworry.com/sitemap.xml`.
2. Create and fill your Google Business Profile (service-area business, "Web designer"/"Web development company"). Use your real details only. Add the profile URL and your LinkedIn/Facebook/Instagram/Clutch pages to `site.socials`.
3. Test share cards: paste a page URL into the LinkedIn Post Inspector and the Facebook Sharing Debugger. Test schema with Google's Rich Results Test.
4. Check `https://webworry.com/robots.txt` and `/llms.txt` load.
5. Replace illustrations with real project screenshots and photos as you collect them (`public/images/<industry>/hero.jpg`). Real work samples and real client reviews are the biggest trust and ranking upgrade.
6. Update `site.lastUpdated` whenever you meaningfully edit content, and publish one guide a week; interlink each new guide to a service and an industry page.
