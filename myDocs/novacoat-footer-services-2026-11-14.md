# novacoat.co.in: Remove "Surface Preparation & Renovation" from footer

**Date:** 2026-11-14
**File changed:** `src/components/Footer.jsx`

## Request

Remove service **07, Surface Preparation & Renovation**, from the footer's Services list.

## Change

The footer used to list every entry from `src/data/services.js`. It now uses a filtered list:

```js
// Services listed in the footer (Surface Preparation & Renovation is left out on purpose).
const footerServices = services.filter((s) => s.slug !== "surface-prep-renovation");
```

and renders `footerServices.map(...)` instead of `services.map(...)`.

The other numbers keep their existing labels from the data file. The footer now shows 01–06:

1. Premium Interior Painting
2. Premium Exterior Painting
3. Premium Waterproofing Solutions
4. Luxury Wall Finish
5. Premium Wood & Metal Finish Solutions
6. Specialised Coating Solutions

### Not changed (on purpose)

The service itself is still on the site. Only the footer link is gone. It still appears in:
- its service page `/services/surface-prep-renovation`
- the Services page listing
- the Contact form "Service required" dropdown

To remove it everywhere, delete or hide its entry in `src/data/services.js` instead.

## Verification

On the local dev server, the footer shows 6 service links and no "Surface Preparation & Renovation". The Contact dropdown still includes it. `eslint` passes and `npm run build` succeeds.

## Status

- Not committed.
