# novacoat.co.in: Production readiness (performance, SEO, security)

**Date:** 2026-11-14
**Branch:** `chore/production-readiness` (from `feat/footer-and-contact-form-updates` @ `0f6974e`, so it also carries the README commit)
**Status:** All changes are local and **not committed yet**.

## Summary

| Area | Before | After |
|---|---|---|
| JavaScript total | 437 KB in one file (134 KB gzip), all pages downloaded up front | **322 KB** across cached chunks. The home page needs ~282 KB (~88 KB gzip); each other page adds 2–10 KB on first visit. |
| Animation library | framer-motion (119 KB), used only for fade-up-on-scroll | **Removed.** Same effect via IntersectionObserver + CSS (0 KB) |
| Local images | 15 JPGs, 2,735 KB | 15 WebP, **916 KB (−67%)** |
| Unsplash backgrounds | 2070 px, quality 80 | 1600 px, quality 60. They're shown at 25–35% opacity under dark overlays, so there's no visible difference. |
| Page titles/descriptions | Same on every page | **Unique per page**, plus canonical URL, Open Graph and Twitter tags |
| Structured data | None | **HousePainter** (LocalBusiness) site-wide, plus **Service + BreadcrumbList** on each service page |
| robots.txt / sitemap.xml | Missing | Added. The sitemap is generated at build time from `services.js` (13 URLs). |
| Social share image / icons | None | `og-image.jpg` (1200×630), Apple touch icon, 192/512 PNG icons, web manifest |
| Security headers | None | HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP |
| `npm audit` | 2 production vulnerabilities (react-router: 1 high, 1 moderate) + ~40 in dev tooling | **0 vulnerabilities** |
| Lint / build | Passing | Passing |

## 1. Performance

### Code splitting (`src/App.jsx`, `src/components/Layout.jsx`)
- Home stays in the main bundle because it's the landing page. About, Services, ServiceDetail, Pricing, Projects, Commercial, Contact and NotFound are `React.lazy` chunks, downloaded only when visited.
- The `<Suspense>` fallback sits **inside** the layout, so the navbar and footer stay on screen and only the page area waits. That's a few milliseconds on a normal connection.

### Vendor chunks (`vite.config.js`)
- `react` chunk (React, React DOM, React Router) and `vendor` chunk (everything else). These change rarely, so returning visitors keep them cached across deploys.
- `build.target: es2020`.

### framer-motion removed (`src/components/Reveal.jsx`)
- It was used in only one place: `Reveal`, which fades and slides content up when it scrolls into view.
- The rewrite uses `IntersectionObserver` + a CSS transition with **the same look**: 24px rise, same easing curve, same durations/delays, triggers at 25% visible, plays once.
- **New:** visitors with "reduce motion" turned on see content immediately with no animation (accessibility).
- `npm uninstall framer-motion`, so it's no longer a dependency.

### Images
- All 15 local JPGs were converted to WebP (quality 74) with `sharp`. Imports in `services.js`, `content.js`, `commercial.js`, `Home.jsx` and `About.jsx` now point to `.webp`, and the JPGs were deleted (still in git history).
- Unsplash URLs: `q=80&w=2070` → `q=60&w=1600` (6 places).
- `index.html` preconnects to `images.unsplash.com`, so the home hero image starts loading sooner.

### Caching (`vercel.json`)
- `/assets/*` (hashed build files): `Cache-Control: public, max-age=31536000, immutable`.
- Share image and icons: 7 days + stale-while-revalidate.

## 2. SEO

### Per-page tags (`src/components/Seo.jsx`, new)
- Each page renders `<Seo title description ... />`. The component updates the **existing** tags from `index.html`: `<title>`, description, canonical, robots, `og:*`, `twitter:*`. Nothing is duplicated.
- Title format: `<Page> | NOVACOAT`, e.g. "Premium Waterproofing Solutions in Murshidabad | NOVACOAT".
- Service pages use the service summary, trimmed to ~155 characters, as the description, and the service hero as the image.
- 404 page: `noindex, follow`.

| Page | Title |
|---|---|
| `/` | NOVACOAT — Premium Painting & Waterproofing in West Bengal |
| `/about` | About Us \| NOVACOAT |
| `/services` | Painting & Waterproofing Services \| NOVACOAT |
| `/services/:slug` | `<Service title>` in Murshidabad \| NOVACOAT |
| `/commercial` | Commercial Painting & Coatings \| NOVACOAT |
| `/pricing` | Pricing \| NOVACOAT |
| `/projects` | Projects \| NOVACOAT |
| `/contact` | Contact & Free Site Visit \| NOVACOAT |
| 404 | Page not found \| NOVACOAT (noindex) |

### `index.html`
- `lang="en-IN"`, default title/description, canonical, robots, geo meta (IN-WB, Murshidabad).
- Open Graph + Twitter card defaults with `og-image.jpg`. **This matters because WhatsApp/Facebook/LinkedIn link previews don't run JavaScript, so they always show these defaults.**
- **JSON-LD `HousePainter`:** name, logo, phone, email, founder, founding year 2018, full address, geo coordinates (from the Google Maps embed), Mon–Sat 09:00–19:00 hours, Facebook/Instagram links. This helps Google show the business in local results.
- `<noscript>` fallback with the phone number.
- Apple touch icon + web manifest.

### Crawling
- `public/robots.txt`: allow all, points to the sitemap.
- `dist/sitemap.xml`: built by a small Vite plugin. It lists home, services, all 7 service pages, commercial, pricing, about, projects and contact, with `lastmod` = build date. New services are added automatically.
- `vercel.json`: `cleanUrls: true`, `trailingSlash: false`, so each page has exactly one URL.

## 3. Security

### HTTP headers (`vercel.json`)

| Header | Value / purpose |
|---|---|
| Strict-Transport-Security | `max-age=63072000; includeSubDomains`: browsers always use HTTPS. Not `preload`, so nothing is committed to the browser preload list. |
| Content-Security-Policy | Only allows the site itself plus the services it uses: Google Fonts, Unsplash images, Web3Forms API, Google Analytics/Tag Manager, Vercel Analytics, Google Maps iframe. Also `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests`. |
| X-Frame-Options | `DENY`: the site can't be embedded in another site (clickjacking). |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | Camera, microphone, geolocation, payment, USB and browsing-topics all disabled. |
| Cross-Origin-Opener-Policy | `same-origin` |

`style-src` keeps `'unsafe-inline'` because React inline `style` attributes (backgrounds, the Reveal animation) need it. Scripts do **not** allow inline code.

### Dependencies
- `npm audit fix` (non-breaking). React Router and dev tooling were updated, and `npm audit` now reports **0 vulnerabilities**.
- framer-motion removed, so there's one less dependency.

### Contact form (`src/pages/Contact.jsx`)
- Length limits: name 80, email 120, city 100, message 2,000 (phone already limited to 10 digits).
- Autofill hints: `name`, `email`, `address-level2`.
- Existing protections kept: honeypot field, phone pattern, Web3Forms key read from env (public by design).

### Google Analytics ID (`src/App.jsx`)
- `VITE_GA_MEASUREMENT_ID` must match `G-XXXXXXXX`. A blank, placeholder or typo value now disables GA instead of being inserted into a script URL.

### Already fine
- All `target="_blank"` links have `rel="noreferrer"` (implies noopener).
- No `dangerouslySetInnerHTML`, `eval` or inline scripts. Production builds have no source maps.
- `.env` is git-ignored.

## Verification

Production build served locally with `vite preview` on port 4174, with **the same headers as `vercel.json`** (the config now mirrors them for preview):
- Home renders. Fonts (Fraunces, Manrope, JetBrains Mono) load under the CSP.
- **0 CSP violations** across home, contact (map iframe, form) and a service page.
- `/contact` → title "Contact & Free Site Visit | NOVACOAT", canonical `https://novacoat.co.in/contact`.
- `/services/waterproofing` → service title/description and JSON-LD `Service` + `BreadcrumbList`.
- `/no-such-page` → "Page not found", `noindex, follow`, no page JSON-LD.
- Reveal animation: the hero headline fades in on load, and sections lower down fade in when scrolled into view.
- Only console error: `/_vercel/insights/script.js` 404. That's expected locally, because the script only exists on Vercel.
- `eslint .` passes, `npm run build` passes, `npm audit` reports 0 vulnerabilities.

Not verified: real Vercel deployment headers (HSTS only applies over HTTPS), Lighthouse score, the hover state of the footer credit.

## Recommendations (not done)

1. **Prerendering / SSR.** The site is a client-rendered SPA. Google renders JavaScript, so per-page SEO works there. But social previews and some crawlers only see the `index.html` defaults. Prerendering each route (e.g. `vite-react-ssg`, or moving to a framework with static generation) would give every page real HTML.
2. **Google Search Console.** Add the property, submit `https://novacoat.co.in/sitemap.xml`, and check the structured data with the Rich Results Test.
3. **Google Business Profile.** Make sure name/address/phone match the JSON-LD exactly.
4. **Self-host fonts.** Google Fonts loads the full Fraunces variable font with SOFT/WONK axes. Self-hosting a subset would save a request and some KB.
5. **Vercel env.** Check that `VITE_WEB3FORMS_KEY` (and optionally `VITE_GA_MEASUREMENT_ID`) are set for Production and Preview.
6. **www redirect.** In Vercel → Domains, redirect `www.novacoat.co.in` → `novacoat.co.in` (the canonical URLs use the apex domain).

## Files changed

- New: `src/components/Seo.jsx`, `public/robots.txt`, `public/site.webmanifest`, `public/og-image.jpg`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, 15 × `src/assets/**/*.webp`.
- Deleted: 15 × `src/assets/**/*.jpg`.
- Modified: `index.html`, `vercel.json`, `vite.config.js`, `package.json`, `package-lock.json`, `src/App.jsx`, `src/components/Layout.jsx`, `src/components/Reveal.jsx`, `src/data/{services,content,commercial}.js`, all 9 pages in `src/pages/`.
- Workspace (outside the repo): `.claude/launch.json` gained a `novacoat-preview` entry (port 4174) for testing production builds.
