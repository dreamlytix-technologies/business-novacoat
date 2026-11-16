# novacoat.co.in — Pull latest & run locally

**Date:** 2026-11-14
**Project:** `my-workspace/novacoat.co.in`
**Repo:** https://github.com/dreamlytix-technologies/novacoat.co.in (branch `main`)

## Goal

Pull the latest code and start the application locally.

## Stack

- React 19 + Vite 7 (SPA), Tailwind CSS 4, framer-motion, react-router-dom 7
- Vercel Analytics + Google Analytics 4 (optional)
- Contact form via Web3Forms
- Deployed on Vercel (`vercel.json`)

Toolchain used: Node v26.13.0, npm 11.20.0.

## Steps performed

### 1. Pull latest code

```bash
cd novacoat.co.in
git pull --ff-only
```

Result: **Already up to date.** Latest commit on `main`:

| Commit | Message |
|---|---|
| `45fb5e2` | Implemented the Vercel and Google analytcs part |
| `5a570fc` | feat: add analytics and harden contact subject stringification |
| `d3ef6e4` | fix(css): ensure ::selection meets contrast requirement |

Working tree was clean.

### 2. Install dependencies

`node_modules` was missing, so:

```bash
npm install
```

Notes:
- npm skipped esbuild's `postinstall` script because it isn't approved under `allowScripts`. Vite still works, since esbuild's platform binary is installed as an optional dependency. If esbuild ever fails, run `npm install-scripts approve esbuild`.
- `npm audit` reports some vulnerabilities (not fixed; review with `npm audit`).

### 3. Start the dev server

I added a `novacoat-web` entry to the workspace-level preview config `my-workspace/.claude/launch.json`:

```json
{
  "name": "novacoat-web",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "dev", "--", "--port", "5174", "--strictPort"],
  "cwd": "novacoat.co.in",
  "port": 5174,
  "autoPort": false
}
```

Port **5174** is used because 5173 is already assigned to `tgvea-web` in the same config.

Equivalent manual command:

```bash
npm run dev -- --port 5174 --strictPort
```

### 4. Verification

- Vite v7.3.1 ready in ~1.2 s at **http://localhost:5174**
- Homepage rendered: nav (Home, About, Services, Commercial, Projects, Pricing, Get a Quote) and the hero "Premium finish. Lasting impression."
- No browser console errors

## Pending / follow-ups

- **No `.env.local`.** The contact form and Google Analytics are inactive locally. To enable them:
  ```bash
  cp .env.example .env.local
  ```
  Then set:
  - `VITE_WEB3FORMS_KEY`: Web3Forms access key
  - `VITE_GA_MEASUREMENT_ID`: GA4 ID (`G-XXXXXXXXXX`), or leave blank to disable

  Then restart the dev server.
- Optionally review the `npm audit` findings.

## Quick reference

| Task | Command |
|---|---|
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |
| Lint | `npm run lint` |
