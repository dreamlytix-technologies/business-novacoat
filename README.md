# NOVACOAT — Website

Marketing website for **NOVACOAT**, a premium painting, waterproofing and
specialised coatings business based in Murshidabad, West Bengal, serving
clients across India.

Built with React 19, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
```

## Scripts

| Command           | Description                                     |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR              |
| `npm run build`   | Produce an optimised production build (`dist/`) |
| `npm run preview` | Preview the production build locally            |
| `npm run lint`    | Run ESLint                                      |

## Project structure

```
src/
  assets/      Images (service heroes, surfaces, team)
  components/  Shared UI (Navbar, Footer, Layout, Reveal, …)
  data/        Site content (site.js, services.js, content.js, commercial.js)
  pages/       Route-level pages (Home, Services, About, Contact, …)
```

Site-wide content — brand details, contact info, social links and
certifications — lives in `src/data/site.js`.

## Environment variables

No `.env` file is committed. Create one locally (it is git-ignored) and set the same
names in Railway for the deployed site. Both are optional — the site builds without them.

| Variable | Purpose |
|----------|---------|
| `VITE_WEB3FORMS_KEY` | Web3Forms access key for the contact form. The form cannot send without it. |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (`G-…`). Analytics is skipped when unset. |

Vite only exposes variables that start with `VITE_`, and their values are compiled into
the public bundle, so never put a private secret in one.

## Deployment

**Live on [Railway](https://railway.com/)** at <https://novacoat.co.in>, which builds and
deploys every push to `main`. `npm run build` outputs a static bundle to `dist/`, so the
site can also be served from any other static host.

`vercel.json` holds the security headers (CSP, HSTS, X-Frame-Options) for a Vercel
deployment. **Railway does not read it**, so those headers are not currently sent in
production.
