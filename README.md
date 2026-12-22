# WebWorry — Next.js website (v12)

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
| `/` | Home: hero with real themes, theme showcase, industries, price builder, services, FAQ, quote form |
| `/designs`, `/designs/[slug]` | 12 themes with scrollable desktop + phone preview and "Choose this theme" |
| `/100-dollar-website` | Flagship page for the main offer |
| `/pricing`, `/contact`, `/about` | Core pages |
| `/services`, `/services/[slug]` | 8 services |
| `/websites-for`, `/websites-for/[slug]` | 10 industries |
| `/website-design-usa` | US-focused page |
| `/compare`, `/compare/[slug]` | WebWorry vs Wix, Squarespace and WordPress |
| `/free-website-checker` | Free 70+ point website audit (`lib/audit`, `/api/check`) |
| `/blog`, `/blog/[slug]`, `/feed.xml` | 18 guides + RSS |
| `/work`, `/work/[slug]` | Case studies. Hidden until you add real ones in `lib/work.ts` |
| `/privacy`, `/terms` | Legal (have them reviewed) |

## Check before you publish
```powershell
npm run typecheck
npm run lint
npm run build
npm start          # then, in a second terminal:
npm run smoke      # opens every page and internal link
```
GitHub runs the same checks on every pull request (`.github/workflows/ci.yml`).

## Edit content (no component changes needed)
- `lib/site.ts` — email, WhatsApp, reply time, turnaround
- `lib/packages.ts` — packages, prices and page limits
- `lib/content.ts` — market comparison, FAQs, trust points, promise, **testimonials**
- `lib/designs.ts` — add or edit selectable designs (colours, copy, layout, artwork style)
- `lib/services.ts`, `lib/industries.ts`, `lib/posts*.ts` — page content; adding an entry creates the page, sitemap entry and links
- `lib/links.ts` — internal-linking rules

## Reviews
No fabricated reviews are included (the FTC bans fake reviews in the USA). Add genuine ones to `testimonials` in `lib/content.ts` and the section appears automatically.
To preview the layout locally only, run with `NEXT_PUBLIC_SAMPLE_REVIEWS=1` — cards are stamped "SAMPLE — not a real customer" and are disabled in production builds.

## Contact form
Copy `.env.example` to `.env.local` and add a free Resend API key. Without a key nothing is lost: the form shows the
visitor their finished message with "Send on WhatsApp" and "Send by email" buttons.

Any link or button can pre-fill the form, even from another page:
- `data-plan="business"`, `data-design="savor"` or `data-brief="…"` on the button
- or a link such as `/contact?plan=business&design=savor` (handy for ads and social posts)

## Before launch
1. Confirm every promise (24h reply, 5–7 day turnaround, package features, revisions) in `lib/site.ts` / `lib/content.ts`.
2. Replace abstract design artwork with real photos/projects when available.
3. Review Privacy/Terms for your jurisdiction.
4. Deploy (Vercel recommended), connect `webworry.com`, submit `/sitemap.xml` to Google Search Console.
5. Follow `SEO-PLAYBOOK.md`.

---

## v4 — pictures, themes and a bigger SEO/GEO layer

**Photos.** Every page uses licensed stock photos from `public/images` (credits in `public/images/CREDITS.txt`). Replace a file with your own of the same name and it is picked up automatically; update its description in `lib/photos.ts`.

**Logo.** `public/logo-mark.png` (header, footer, favicon, Organization schema, share images) and `public/logo-full.png`. Replace both with an SVG/PNG export from your designer any time.

**SEO/GEO added**
- Every title <= 60 and description <= 158 characters (auto-fitted in `lib/seo.ts`; edit the source text in `lib/*.ts`).
- `robots.txt` with explicit rules for AI/answer-engine crawlers; `/llms.txt` generated from your content.
- Per-page share images (services, industries, designs, blog) via `lib/og.tsx`; apple-icon and favicon use the logo.
- "Quick answer" boxes with visible "Last updated" (change `site.lastUpdated` in `lib/site.ts`), HowTo schema ($100 page), 50-state `areaServed` + US time-zone table, richer Organization schema (logo ImageObject, knowsAbout, slogan, OfferCatalog).
- Sitemap `lastmod` comes from `site.lastUpdated` (not "now"), RSS `<link>` in head, Google/Bing verification via env vars (`.env.example`).
- `site.socials` in `lib/site.ts` holds your real profile URLs (footer icons and `sameAs`).

## v7 — brand theme, comparison & price builder
- **Market comparison** (`components/MarketCompare.tsx`, data in `lib/content.ts` → `marketRows`): WebWorry vs DIY builders, freelancers and agencies, with cited sources. Re-check figures yearly and bump `marketCheckedOn`. Also exported to `/llms.txt` for AI answer engines.
- **Price builder** (`components/PriceBuilder.tsx`): visitors pick pages + features and see the recommended package; sends a pre-filled WhatsApp message or pre-selects the contact form. It only maps to your real packages, never invents prices.
- Hero and page headers use CSS entrance animations (no JS wait) for better LCP.
- Preview the production build: `npm run build; npm start`.

## v12: one consistent, professional design
- **Styles**: `app/globals.css` holds the design tokens (colors, type sizes, spacing, corners) at the top, then buttons, header, home page, inner pages and breakpoints. `app/content.css` holds articles, comparisons, case studies and the website checker. Change a color once, in the tokens.
- **Type**: Figtree everywhere, bundled in `lib/fonts/`. The name in the header is the real logo lettering (`components/Wordmark.tsx`).
- **One main button**: "Get a free quote" is always the solid blue button and WhatsApp the outlined one. Keep it that way when you add a section.
- **Home page**: hero with a live theme picker (`components/Hero.tsx`, `ThemeShowcase.tsx`), reasons and sample quote (`WhyUs.tsx`), themes (`ThemeRow.tsx`), prices, steps, work, industries, questions, form.
- **Theme pictures**: `public/images/theme-shelf/`. Retake one if you change that theme.
- **Guide covers** without their own photo are chosen in `lib/photos.ts`.

## v11 — faster, shorter, easier to contact
- **To see the real speed** run `npm run build` once, then `npm start`. `npm run dev` is for editing: it prepares each page the first time you open it, so it always feels slower. It now uses Turbopack.
- **Packages** live in `lib/packages.ts`: Starter $100 (up to 5 pages), Business $249 (up to 12), Growth $499 (up to 30), then a custom quote. A few guides and page descriptions repeat the prices in their text, so search for the old price when you change one.
- **WhatsApp links** open with the visitor's business name, theme, color and package already written (`lib/enquiry.ts`, `components/ClickSignals.tsx`).
- **Home page**: `WhyUs` (reasons in `lib/content.ts`) and `OtherProjects` (existing websites and big projects).

## v10 — make it theirs, and tell the whole price
- **Try it with your business**: the name and color a visitor types (`components/ThemeShowcase.tsx`, `components/PreviewForm.tsx`) appear in every theme preview and in the quote form. Kept in the browser (`lib/quote.ts`). Colors are in `lib/brandColors.ts`.
- **Sample themes make no claims**: no ratings, customer counts or invented reviews. Keep it that way when you edit `lib/designs.ts`.
- **Cost receipt** (`components/Receipt.tsx`): domain and hosting figures come from `runningCosts` in `lib/runningCosts.ts`, which also feeds the compare pages, guides and FAQ. Checked December 2026; check them again once a year.
- **Quote form**: only a name and one way to reply (email or WhatsApp number) are required. "Send it on WhatsApp" opens a message with everything typed so far. The chosen package and theme sit under "Change".
- **Team section on /about**: hidden until you add real names and photos to `team` in `lib/site.ts`.
- **Page loading** shows a thin bar (`components/NavProgress.tsx`) and never covers the page.

## v8 — enquiries, speed, accessibility
- **Quote form** remembers the package, theme and price-builder answers a visitor picked, on any page (`lib/quote.ts`, `components/ClickSignals.tsx`).
- **Analytics events** (only when `NEXT_PUBLIC_GA_ID` is set): `generate_lead`, `whatsapp_click`, `email_click`.
- **Theme previews** adjust accent text so it is always readable (`lib/color.ts`).
- **Website checker** can only connect to public internet addresses, checked at connection time (`lib/audit/net.ts`).
- **Guides with sources**: `lib/postsGuides.ts`. Add `sources` to any post to list them under the article.
