# Appliance Repair Chennai: website

Astro 7 + Tailwind CSS 4. Static site, mobile-first, built as the landing page for Google Ads.

## Run it locally

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs the finished site to dist/
npm run preview    # serves dist/ to check the production build
```

Needs Node 22.23.4 or newer.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp number, email, address, hours, Udyam number | `src/data/business.ts` (every page reads from here) |
| Colours and font | `src/styles/global.css` (`@theme` block) |
| Home page | `src/pages/index.astro` |
| Other pages | `src/pages/*.astro` |
| Header, footer, sticky call bar | `src/components/Header.astro`, `src/components/Footer.astro` |
| Photos | `src/assets/images/` (Astro converts them to AVIF/WebP at several sizes on build) |

Page URLs are clean: `/services/`, `/about/`, `/contact/`, `/privacy-policy/`, `/terms-conditions/`. The old `.html` addresses permanently redirect to them (rules in `public/.htaccess`, which Hostinger's servers read).

## Deploy to Hostinger from GitHub

1. Push this folder to a GitHub repository (`_original-site/`, `node_modules/` and `dist/` are git-ignored).
2. In hPanel: **Websites → Add website → Node.js Apps → Import Git repository**, and pick the repo.
3. Build settings:
   - Framework: **Astro** (or "Other")
   - Node version: **22** or newer
   - Build command: `npm run build`
   - Output directory: `dist`
4. Optional: add the environment variable `PUBLIC_GTM_ID` = your Google Tag Manager container ID (`GTM-XXXXXXX`) to switch on Tag Manager. Then rebuild.
5. If your live domain is not `appliancerepairchennai.com`, change `site` in `astro.config.mjs` (used for canonical URLs).

Every push to the connected branch triggers a rebuild.

## Google Ads notes

- Every phone link pushes a `call_click` event to the `dataLayer`, and the WhatsApp sheet pushes `whatsapp_open` and `whatsapp_click`. Use these as conversion triggers. In Tag Manager, create a Custom Event trigger on `call_click` and attach your Google Ads conversion tag to track calls from the website.
- All photos are AI-generated illustrations. They are labelled as such on the page and in the footer, so the ads can't be read as showing your real staff or jobs. If you take real photos of your own work, swap them in under `src/assets/images/` and remove the "AI-generated illustration" captions for those photos.
- The footer states the business is independent and not affiliated with any manufacturer. Keep it: it makes clear you are not the manufacturer, which helps avoid misrepresentation flags on your ads.

## Speed

Lighthouse (December 2026, local production build): Performance 99–100 on mobile and 100 on desktop for every page; Accessibility, Best Practices and SEO 100. To keep it there: animate only `transform` and `opacity`, keep images in `src/assets/images/` so Astro optimises them, and avoid adding third-party scripts beyond Tag Manager.
