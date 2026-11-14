# novacoat.co.in: Contact page "Service required" dropdown unreadable

**Date:** 2026-11-14
**Page:** `/contact`
**File changed:** `src/pages/Contact.jsx` (the `SelectField` component)

## Problem

On the Contact page, opening the **Service required** dropdown showed a white list where the options were nearly invisible: near-white text on a white background. Only the highlighted "— Select a service —" row could be read.

## Cause

The `<select>` uses `bg-transparent text-bone-50` (near-white text) to fit the dark form. The browser draws the opened option list as its own native popup. The `<option>` elements inherited the near-white text color, but the popup kept the browser's default white (light-theme) background.

## Fix

I added three Tailwind classes to the `<select>` in `SelectField`:

```diff
- className="... focus:outline-none transition appearance-none"
+ className="... focus:outline-none transition appearance-none [color-scheme:dark] [&_option]:bg-ink-900 [&_option]:text-bone-50"
```

- `[color-scheme:dark]` tells the browser to draw the native popup (and its scrollbar) in dark mode.
- `[&_option]:bg-ink-900`: each option gets the site's dark navy (`#08122a`).
- `[&_option]:text-bone-50`: each option gets the site's light text (`#fbf9f4`).

The closed field looks the same as before: transparent, gold underline and gold arrow. Every `SelectField` on the site gets this fix, since it's a shared component.

## Follow-up: left spacing for options

The options in the opened list sat right against the left edge. I added padding to each option:

```diff
- ... [&_option]:bg-ink-900 [&_option]:text-bone-50"
+ ... [&_option]:bg-ink-900 [&_option]:text-bone-50 [&_option]:px-3 [&_option]:py-1.5"
```

- `px-3`: 12px space on the left and right.
- `py-1.5`: 6px above and below each option, so rows are less cramped.

The closed field is unchanged. Its text still lines up with the other form fields' left edge.

**This didn't work in Chrome on Windows.** Its native dropdown list ignores `padding` on `<option>`, so in your screenshot the text still sat against the left edge.

## Follow-up 2: stylable dropdown (`appearance: base-select`)

Chrome/Edge 135+ support **customizable select** (`appearance: base-select`). It draws the option list as part of the page, so CSS can fully style it. I enabled it for this select:

- `src/pages/Contact.jsx`: added class `nc-select` to the `<select>` in `SelectField`.
- `src/index.css`: new block at the end, wrapped in `@supports (appearance: base-select)`:
  - The closed field still looks like the other inputs: bottom border only, no radius, our own gold chevron. The browser's built-in arrow (`::picker-icon`) is hidden.
  - List (`::picker(select)`): dark navy `ink-900` background, thin gold border, shadow, 6px top/bottom padding, 6px gap below the field.
  - Options: **10px top/bottom, 18px left/right padding**, 14px text, light `bone-100` color. They get an `ink-700` highlight on hover or keyboard focus, and the selected option is gold. The default checkmark is hidden.

Browsers without base-select (Firefox, Safari, older Chrome) skip this block. They keep the earlier native fallback: dark list, light text, padding where the browser supports it.

## Verification

On the local dev server (http://localhost:5174/contact):
- The `service` select has computed `color-scheme: dark`.
- Options have background `rgb(8, 18, 42)` and text `rgb(251, 249, 244)`.
- After the follow-up: option computed padding is 12px left/right and 6px top/bottom.
- After follow-up 2, in Chromium 156: computed `appearance: base-select`, option padding 18px left. A screenshot of the open list shows every option indented on a dark background, with the placeholder in gold.
- Keyboard selection (Enter, ↓×4, Enter) sets the value to `luxury-wall-finish`, and the closed field shows "Luxury Wall Finish". `npm run build` succeeds.
- All 9 options are present: placeholder, 7 services, "Other / Not sure".
- There are no browser console errors.

Before follow-up 2, the opened native popup couldn't be screenshotted from the automation browser. With base-select it renders in the page and was captured.

## Status

- Not committed. It's together with the uncommitted footer credit and social-link changes from today.
