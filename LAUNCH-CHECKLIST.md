# WebWorry — Go-live checklist

Status on 22 Dec 2026: the site builds cleanly, 0 npm vulnerabilities, all 65 sitemap pages and
internal links return 200, every page has one H1 + meta description, schema/robots/sitemap/llms.txt are in place,
and until email is configured the contact form hands visitors a ready-written WhatsApp or email message. What's left needs **your** accounts.

---

## 0. Confirm before launch (5 min)
- [ ] You own **webworry.com**. The whole site (canonical URLs, sitemap, schema) points there. If the domain is
      different, change `url` in `lib/site.ts` and rebuild.
- [ ] **hello@webworry.com** receives mail (see step 5), or change `email` in `lib/site.ts`.
- [ ] WhatsApp number `+1 225 483 5392` is correct (`lib/site.ts`).
- [ ] You can honour every promise: $100/$199/$349 scopes, 5–7 day turnaround, 24h replies, revision rounds
      (`lib/site.ts`, `lib/content.ts`).
- [ ] Privacy and Terms pages read correctly for your business (`app/privacy`, `app/terms`).

## 1. Install Git and save the code (10 min)
```powershell
winget install --id Git.Git -e
```
Close and reopen the terminal, then in this folder:
```powershell
git init
git add -A
git commit -m "WebWorry v7 launch"
```

## 2. Put the code on GitHub (5 min)
1. Create a free account at github.com → **New repository** → name `webworry` → **Private** → Create.
2. Run the two commands GitHub shows under "push an existing repository" (`git remote add origin …` and `git push -u origin main`).

## 3. Deploy on Vercel (10 min, free Hobby plan is enough to start)
1. vercel.com → **Sign up with GitHub** → **Add New… → Project** → import `webworry`.
2. Framework is detected as Next.js. Leave build settings as they are.
3. **Environment Variables** (can be added later, then redeploy):
   | Name | Value |
   |---|---|
   | `RESEND_API_KEY` | from step 5 |
   | `CONTACT_TO_EMAIL` | the inbox that should receive enquiries |
   | `CONTACT_FROM_EMAIL` | `WebWorry <noreply@webworry.com>` (after verifying the domain in Resend) |
   | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | token from step 6 (optional if you verify by DNS) |
   | `NEXT_PUBLIC_BING_SITE_VERIFICATION` | token from step 7 (optional) |
   | `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID, to count visits and quote requests (optional) |
4. **Deploy**. You get a `*.vercel.app` preview URL — click through it once.

*No GitHub?* `npx vercel` in this folder deploys straight from your computer (it asks you to log in).

## 4. Connect the domain (15 min + DNS wait)
1. Vercel project → **Settings → Domains** → add `webworry.com` and `www.webworry.com`.
2. Set `www` to **redirect to** `webworry.com` (the site's canonical address).
3. At your domain registrar, add exactly the DNS records Vercel shows (usually an **A** record for `@` and a
   **CNAME** for `www`). HTTPS is issued automatically.
4. Wait until both show "Valid Configuration" (minutes to a few hours).

## 5. Make the contact form send email (15 min)
1. resend.com → sign up → **Domains → Add** `webworry.com` → add the DNS records it shows at your registrar → Verify.
2. **API Keys → Create** → paste into Vercel as `RESEND_API_KEY`; set `CONTACT_FROM_EMAIL` → **Redeploy**.
3. A mailbox for `hello@webworry.com`: Zoho Mail (free plan), Google Workspace (paid), or Cloudflare Email
   Routing (free forwarding to your Gmail).
4. Send a test enquiry from the live site and check it arrives.

## 6. Google Search Console (10 min)
1. search.google.com/search-console → **Add property → Domain** → `webworry.com` → add the DNS TXT record → Verify.
2. **Sitemaps** → submit `https://webworry.com/sitemap.xml`.
3. **URL Inspection** → request indexing for `/`, `/100-dollar-website`, `/pricing`, `/services/website-design`.

## 7. Bing Webmaster Tools (5 min) — also feeds ChatGPT search and Copilot
1. bing.com/webmasters → **Import from Google Search Console** (fastest).
2. Confirm the sitemap is listed.

## 8. After launch — the work that actually wins clients
- [ ] Test on your phone: hero, price builder, WhatsApp button, contact form.
- [ ] Run pagespeed.web.dev and search.google.com/test/rich-results on the home page.
- [ ] Create profiles on **Clutch, GoodFirms, DesignRush, LinkedIn (company page)**, and add their URLs to
      `site.socials` in `lib/site.ts` (feeds Organization `sameAs`, which helps Google and AI assistants trust you).
- [ ] Add **2–3 real portfolio projects** and **genuine client reviews** (`testimonials` in `lib/content.ts`).
      Never invent reviews — the FTC fines fake reviews in the US.
- [ ] Publish one guide a week (see `SEO-PLAYBOOK.md`) and re-check the comparison prices yearly
      (`marketRows` / `marketCheckedOn` in `lib/content.ts`).
- [ ] Optional: enable **Vercel Web Analytics** in the Vercel dashboard to see visitors and top pages.
