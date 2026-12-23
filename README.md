# WebWorry website

The website for WebWorry, a web design business for small businesses and startups.
Built with Next.js, React and TypeScript. Every page is static, so it can be hosted anywhere.

## Run it

```bash
npm install
npm run dev        # work on it at http://localhost:3000
npm run build      # creates the finished website in out/
npm run preview    # serves out/ at http://localhost:3100
npm run typecheck
npm run format
```

## Change the content

| To change                                  | Edit                 |
| ------------------------------------------ | -------------------- |
| WhatsApp number, email, social links, menu | `data/site.ts`       |
| Package names, prices, comparison table    | `data/packages.ts`   |
| Services                                   | `data/services.ts`   |
| Cost guide                                 | `app/guides/`        |
| Search engine business data                | `data/structured.ts` |
| Concept designs                            | `data/work.ts`       |
| Questions and answers                      | `data/faqs.ts`       |
| Image list (update when adding an image)   | `data/images.ts`     |

Section layouts are in `components/`, pages in `app/`, and styles in `app/globals.css`.

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` when building if the domain isn't `https://webworry.com`. It is used for
  search and sharing addresses.
- Turn on compression (gzip or Brotli) at the host. Most hosts do this already, and phone speed depends on it.
- Send `www.webworry.com` and `http://` addresses to `https://webworry.com`, so search engines see one site.
- If an older website is live on the domain, redirect its page addresses to the closest new page.

## After launch

- Add the site to Google Search Console. To verify with a tag, build with
  `NEXT_PUBLIC_GOOGLE_VERIFICATION` set to the code Google gives you.
- Submit `https://webworry.com/sitemap.xml` there and in Bing Webmaster Tools.

## Search

Each page sets its title and description through `pageMetadata`. New services added to
`data/services.ts` get a page, a sitemap entry and structured data automatically.
Update `updated` in `data/guides.ts` when the cost guide's figures are checked again.

## How the quote form works

The form writes a message from the visitor's answers and opens it in WhatsApp, or in their email app.
Nothing is stored by the website, so there is no server or database to look after.

## Images

The logo is `public/images/logo.webp` (header, without the tagline) and `logo-full.webp` (footer). Both
have white lettering and need a dark background.

The businesses shown in the concept designs are fictional and are labelled as concepts on the site.
Photographs are from Adobe Stock's free collection.
