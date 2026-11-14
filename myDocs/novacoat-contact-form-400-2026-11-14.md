# novacoat.co.in: Contact form returns 400 locally

**Date:** 2026-11-14
**Page:** `/contact`
**Code:** `src/pages/Contact.jsx`, `handleSubmit` (lines 21–70)

## Symptom

Submitting the Contact form on the local dev server (http://localhost:5174/contact) fails with **HTTP 400**.

## Cause

The form posts to Web3Forms:

```js
fetch("https://api.web3forms.com/submit", {
  method: "POST",
  body: JSON.stringify({
    access_key: import.meta.env.VITE_WEB3FORMS_KEY,
    ...payload,
    ...
  }),
});
```

The project had **no env file** (only `.env.example`). So `import.meta.env.VITE_WEB3FORMS_KEY` is `undefined`, and `JSON.stringify` drops the `access_key` field entirely. Web3Forms rejects any request without a valid access key with **400 Bad Request**.

Nothing is wrong with the form code itself. The key is only missing locally. Production on Vercel works only if `VITE_WEB3FORMS_KEY` is set in the Vercel project's environment variables.

## Fix

1. Get the Web3Forms access key:
   - Use the existing one from the Vercel project: **Settings → Environment Variables → `VITE_WEB3FORMS_KEY`**, or
   - Create one at https://web3forms.com. Enter the email address that should receive enquiries, and the key arrives by email.
2. In the project root, create `.env`:
   ```bash
   cp .env.example .env
   ```
   Then set:
   ```
   VITE_WEB3FORMS_KEY=<your-access-key>
   VITE_GA_MEASUREMENT_ID=          # optional; leave blank locally
   ```
3. **Restart the dev server.** Vite only reads `.env*` files at startup.
4. Submit the form again. A success response shows the "thank you" state, and the enquiry arrives at the email tied to the key.

Notes:
- `.env` is git-ignored (`.env` in `.gitignore`; only `.env.example` is committed), so the key stays out of the repo.
- The Web3Forms key is public/client-side by design. It ends up in the built JS and only allows sending to the registered email.
- If you still get a 400 *with* the key set, the form shows Web3Forms' `message` text below the button, e.g. an invalid key or a domain restriction. Check the response in DevTools → Network → `submit`.

## Status

- Created the env file in the project root. It started as `.env.local`, and at your request I renamed it to **`.env`**. Confirmed git-ignored.
- You filled in `VITE_WEB3FORMS_KEY`. `VITE_GA_MEASUREMENT_ID` is left blank, so local visits aren't tracked.
- Restarted the dev server (port 5174). Checked that the key is loaded: the served `Contact.jsx` has a 36-character `VITE_WEB3FORMS_KEY`. The key itself wasn't printed.
- No test enquiry was sent, because it would deliver a real email. Submit the form once to confirm the 400 is gone.
- No code change needed.
