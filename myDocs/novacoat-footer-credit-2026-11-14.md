# novacoat.co.in: Footer copyright & developer credit

**Date:** 2026-11-14
**File changed:** `src/components/Footer.jsx`

## Request

Add this line to the site footer:

> © Copyright 2026. All Rights Reserved. Developed by [Dreamlytix](https://dreamlytix.com/)

## Change

The footer's bottom bar (left side, opposite the motto) had a short copyright notice:

```jsx
<span>© {new Date().getFullYear()} Novacoat</span>
```

I replaced it with the requested line. "Dreamlytix" links to https://dreamlytix.com/:

```jsx
<span>
  © Copyright 2026. All Rights Reserved. Developed by{" "}
  <a
    href="https://dreamlytix.com/"
    target="_blank"
    rel="noreferrer"
    className="text-gold-400 transition hover:text-gold-300"
  >
    Dreamlytix
  </a>
</span>
```

Notes:
- "Dreamlytix" uses the site's gold accent and gets lighter on hover, matching the other footer links.
- The link opens in a new tab (`target="_blank"`, `rel="noreferrer"`).
- The year is fixed at **2026**, as in the requested text. The old code updated the year automatically with `new Date().getFullYear()`. To make it automatic again, replace `2026` with `{new Date().getFullYear()}`.

## Follow-up: normal case and body font

At first the line used the footer bar's existing style: monospace (JetBrains Mono), ALL CAPS, wide letter-spacing. You asked for no all-caps and the same font as the rest of the site, so the wrapper changed:

```diff
- <div className="font-mono uppercase tracking-[0.2em]">
+ <div className="font-body text-sm">
```

It now renders in **Manrope** (the site's body font, `--font-body`), normal case, normal letter-spacing, 14px. It keeps the muted footer color.

## Follow-up 2: redesign ("make it more cool")

The bottom bar is now three parts:

| Left | Centre | Right |
|---|---|---|
| `© 2026 Novacoat ◆ All rights reserved.` | motto, *We Coat. You Trust.* | `● Crafted by Dreamlytix ↗` |

Details:
- **Divider:** the flat border became a gold hairline that fades out at both ends (`bg-linear-to-r from-transparent via-gold-400/40 to-transparent`).
- **Copyright:** "Novacoat" is set as a mini logo in the display serif, "Nova" in bone white and "coat" in gold, like the header logo. A small gold ◆ separates it from "All rights reserved."
- **Credit link** (`https://dreamlytix.com/`, opens in a new tab):
  - A small gold dot pulses gently. It uses `motion-safe:animate-ping`, so it stays still for visitors who turn off animations.
  - "Crafted by" in body text, then **Dreamlytix** in gold italic display serif.
  - On hover, a gold gradient underline sweeps in under "Dreamlytix" from left to right, the text brightens, and the ↗ arrow nudges up and to the right.
  - Screen readers hear "Crafted by Dreamlytix (opens in a new tab)".
- **Layout:** three columns on desktop (left, centre, right aligned). On phones it stacks: copyright, motto, credit.

Wording changes from the original request: "Developed by" → "Crafted by", and "© Copyright 2026. All Rights Reserved." → "© 2026 Novacoat ◆ All rights reserved." Both are easy to revert in `Footer.jsx`.

## Verification

On the local dev server (http://localhost:5174):
- The footer text reads "© Copyright 2026. All Rights Reserved. Developed by Dreamlytix".
- The link's `href` is `https://dreamlytix.com/`.
- After the follow-up: computed font is Manrope (same as `<body>`), `text-transform: none`, `letter-spacing: normal`.
- After follow-up 2: screenshots at 1280px (three columns, credit on the right) and 375px mobile (stacked, no sideways scrolling) look right. `eslint` passes.
- There are no browser console errors.

## Status

- Not committed. Commit and push when ready, so Vercel deploys it.
