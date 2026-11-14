# novacoat.co.in: Social links (remove YouTube, set Instagram)

**Date:** 2026-11-14
**File changed:** `src/data/site.js` (the `social` array, which the footer renders as FB / IG / WA badges)

## Request

Remove YouTube and add the Instagram profile https://www.instagram.com/novacoat_painting_services

## Change

| Platform | Before | After |
|---|---|---|
| Facebook | `https://www.facebook.com/share/1HKEnCnfTF/` | unchanged |
| Instagram | `https://instagram.com/` (placeholder) | `https://www.instagram.com/novacoat_painting_services` |
| WhatsApp | `https://wa.me/919800667090` | unchanged |
| YouTube | `https://youtube.com/` (placeholder) | **removed** |

```js
social: [
  { label: "Facebook", href: "https://www.facebook.com/share/1HKEnCnfTF/", short: "FB" },
  { label: "Instagram", href: "https://www.instagram.com/novacoat_painting_services", short: "IG" },
  { label: "WhatsApp", href: "https://wa.me/919800667090", short: "WA" },
],
```

The Instagram entry already existed with a placeholder URL, so I updated it instead of adding a second one. No other file in the project refers to YouTube.

## Verification

On the local dev server (http://localhost:5174), the footer social badges are now FB, IG and WA:
- IG → https://www.instagram.com/novacoat_painting_services
- There is no YT badge.
- There are no browser console errors.

## Status

- Not committed. This is together with the uncommitted footer credit change (`novacoat-footer-credit-2026-11-14.md`).
