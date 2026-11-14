# novacoat.co.in: Contact form phone field accepts letters

**Date:** 2026-11-14
**Page:** `/contact`
**File changed:** `src/pages/Contact.jsx` (the phone `<Field>` and the `Field` component)

## Problem

You could type letters and symbols into the **Phone** field on the Contact form. It was a plain `type="text"` input with no restrictions.

## Fix

The phone field now has these settings:

```jsx
<Field
  label="Phone"
  name="phone"
  type="tel"
  placeholder="Mobile number"
  required
  inputMode="numeric"
  autoComplete="tel-national"
  maxLength={10}
  pattern="[6-9][0-9]{9}"
  title="Enter a valid 10-digit mobile number"
  onInput={(e) => {
    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "").slice(0, 10);
  }}
/>
```

| Setting | Effect |
|---|---|
| `onInput` strips non-digits | Letters, spaces, `-`, `+` etc. disappear as you type or paste |
| `maxLength={10}` + `.slice(0, 10)` | At most 10 digits |
| `pattern="[6-9][0-9]{9}"` | The form only submits a valid Indian mobile number: 10 digits starting with 6–9. Otherwise the browser shows the `title` message. |
| `type="tel"` + `inputMode="numeric"` | Phones show the number keypad |
| `autoComplete="tel-national"` | Autofill offers the number without `+91` |

To support this, the shared `Field` component now passes any extra props (`...rest`) through to its `<input>`. Other fields are unchanged.

## Verification

On the local dev server (http://localhost:5174/contact):
- Typing `9800667090` gives value `9800667090`, which is valid.
- Typing `5abc` after that is blocked, and the value stays `9800667090`.
- Typing digits mixed with letters, `9a8b0c0d6e6f7g0h9i0Z5`, one key at a time keeps only digits: `9800667090`, valid.
- The input has `type=tel`, `inputMode=numeric`, `maxLength=10` and the pattern set.
- `eslint` passes on the changed files, and `npm run build` succeeds.

Note: the browser automation tool caps typed text at `maxLength` characters, letters included. So in automated typing, mixed input can stop short. With real keyboard typing and pasting, letters are removed first and don't count toward the limit.

## Status

- Not committed.
