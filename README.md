# WebWorry — Next.js website (v3)

Animated, SEO-focused marketing site for WebWorry's $100 starter websites, aimed at US small businesses.

## Run
```powershell
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Requires Node 20.9+. (Windows PowerShell blocked scripts? Run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` or use `npm.cmd`.)

## Pages
| Route | Purpose |
|---|---|
| `/` | Home: hero with live design previews, design picker, pricing, trust, USA, blog, FAQ, contact |
| `/designs`, `/designs/[slug]` | 12 selectable designs with scrollable desktop + mobile preview and "Choose this design" |
| `/100-dollar-website` | Flagship page for your main hook |
| `/pricing`, `/contact`, `/about` | Core pages |
| `/services`, `/services/[slug]` | 8 service pillars (web development, software development, web apps, e-commerce…) |
| `/websites-for/[slug]` | 10 industry pages |
| `/website-design-usa` | US-focused page |
| `/blog`, `/blog/[slug]`, `/feed.xml` | 6 articles + RSS |
| `/privacy`, `/terms` | Legal (have them reviewed) |

## Edit content (no component changes needed)
- `lib/site.ts` — email, WhatsApp, reply time, turnaround
- `lib/content.ts` — packages & prices, FAQs, trust points, promise, **testimonials**
- `lib/designs.ts` — add or edit selectable designs (colours, copy, layout, artwork style)
- `lib/services.ts`, `lib/industries.ts`, `lib/posts.ts` — page content; adding an entry creates the page, sitemap entry and links
- `lib/links.ts` — internal-linking rules

## Reviews
No fabricated reviews are included (the FTC bans fake reviews in the USA). Add genuine ones to `testimonials` in `lib/content.ts` and the section appears automatically.
To preview the layout locally only, run with `NEXT_PUBLIC_SAMPLE_REVIEWS=1` — cards are stamped "SAMPLE — not a real customer" and are disabled in production builds.

## Contact form
Copy `.env.example` to `.env.local` and add a free Resend API key. Without it, the form opens WhatsApp with the enquiry pre-filled.

## Before launch
1. Confirm every promise (24h reply, 5–7 day turnaround, package features, revisions) in `lib/site.ts` / `lib/content.ts`.
2. Replace abstract design artwork with real photos/projects when available.
3. Review Privacy/Terms for your jurisdiction.
4. Deploy (Vercel recommended), connect `webworry.com`, submit `/sitemap.xml` to Google Search Console.
5. Follow `SEO-PLAYBOOK.md`.

---

## v4 — pictures, themes and a bigger SEO/GEO layer

**Pictures without photo files.** `components/Scene.tsx` draws 10 animated industry illustrations (restaurant, gym, salon, home services, real estate, clinic, photographer, online store, startup, professional services). They re-colour from `lib/themes.ts`, react to the mouse (`SceneStage`), and visitors can click "Try colours". They appear on industry pages, industry cards, every design preview, blog covers and hero images.

**Real photos later (optional).** Put `hero.jpg` (or `.webp` / `.png`, ~1600x1200) in `public/images/<industry>/` (e.g. `public/images/restaurants/hero.jpg`). That industry's hero switches from the illustration to your photo automatically; see `lib/photos.ts`. Use only photos you own or have licensed (Unsplash/Pexels licences are fine; keep the credit if required).

**Logo.** `public/logo-mark.png` (header, footer, favicon, Organization schema, share images) and `public/logo-full.png`. Replace both with an SVG/PNG export from your designer any time.

**SEO/GEO added**
- Every title <= 60 and description <= 158 characters (auto-fitted in `lib/seo.ts`; edit the source text in `lib/*.ts`).
- `robots.txt` with explicit rules for AI/answer-engine crawlers; `/llms.txt` generated from your content.
- Per-page share images (services, industries, designs, blog) via `lib/og.tsx`; apple-icon and favicon use the logo.
- "Quick answer" boxes with visible "Last updated" (change `site.lastUpdated` in `lib/site.ts`), HowTo schema ($100 page), 50-state `areaServed` + US time-zone table, richer Organization schema (logo ImageObject, knowsAbout, slogan, OfferCatalog).
- Sitemap `lastmod` comes from `site.lastUpdated` (not "now"), RSS `<link>` in head, Google/Bing verification via env vars (`.env.example`).
- Fill `site.socials` in `lib/site.ts` with your real profile URLs to switch on `sameAs`.

## v5 — colour + interaction
Light, violet and lime section bands (`.sec-alt`, `.sec-color`, `.sec-sun`) replace the all-black look; the home page has an interactive industry explorer (`components/IndustryExplorer.tsx`); `components/SplitSection.tsx` puts an interactive scene beside the text on the $100, service, pricing and about pages.

## v7 — brand theme, WebGL hero, comparison & price builder
- **Brand theme** (`app/brand.css`, loaded after `globals.css`): near-black + the logo's electric blue, cyan and violet. The old v6 light layer was removed from `globals.css`.
- **3D hero** (`components/Hero3D.tsx`): three.js version of the logo "W", arrow and click sparks, with orbits, shapes and particles. Lazy-loaded after the page is idle (never delays the headline), pauses off-screen, respects reduced motion, falls back to a CSS glow without WebGL.
- **Market comparison** (`components/MarketCompare.tsx`, data in `lib/content.ts` → `marketRows`): WebWorry vs DIY builders, freelancers and agencies, with cited sources. Re-check figures yearly and bump `marketCheckedOn`. Also exported to `/llms.txt` for AI answer engines.
- **Price builder** (`components/PriceBuilder.tsx`): visitors pick pages + features and see the recommended package; sends a pre-filled WhatsApp message or pre-selects the contact form. It only maps to your real packages, never invents prices.
- Hero and page headers use CSS entrance animations (no JS wait) for better LCP.
- Preview the production build: `npm run build; npm start`.
