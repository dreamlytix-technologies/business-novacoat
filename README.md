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

## Deployment

`npm run build` outputs a static bundle to `dist/`, deployable to any static
host (Vercel, Netlify, Cloudflare Pages, S3).
