# novacoat.co.in: Commit & push of today's changes

**Date:** 2026-11-14
**Branch:** `feat/footer-and-contact-form-updates`, created from `main` at `45fb5e2`. Not pushed to `main`, as you asked.
**Commit:** `9ba5f74` "Refresh footer credit and improve contact form usability"
**Remote:** https://github.com/dreamlytix-technologies/novacoat.co.in/tree/feat/footer-and-contact-form-updates

## What's in the commit

| File | Change | Doc |
|---|---|---|
| `src/components/Footer.jsx` | Redesigned bottom bar with copyright, motto and animated "Crafted by Dreamlytix" credit. Surface Preparation & Renovation removed from footer services. | `novacoat-footer-credit-2026-11-14.md`, `novacoat-footer-services-2026-11-14.md` |
| `src/data/site.js` | YouTube removed. Instagram → `instagram.com/novacoat_painting_services`. | `novacoat-social-links-2026-11-14.md` |
| `src/pages/Contact.jsx` | Phone field accepts digits only. Service dropdown styling (`nc-select`, option colors/padding). `Field` passes extra props. | `novacoat-phone-field-digits-only-2026-11-14.md`, `novacoat-contact-dropdown-fix-2026-11-14.md` |
| `src/index.css` | `appearance: base-select` styles for the dropdown list. | `novacoat-contact-dropdown-fix-2026-11-14.md` |

4 files changed, 114 insertions, 10 deletions.

## Not committed (on purpose)

- `.env`: contains the Web3Forms key. It's git-ignored.
- `myDocs/`: these notes. Left untracked because you hadn't confirmed whether they belong in the repo.

## Checks before committing

- `eslint` passed on the changed files, and `npm run build` succeeded.
- The staged diff contains no access key or `.env` content.

## Follow-up: README commit

- **PR #1** (https://github.com/dreamlytix-technologies/novacoat.co.in/pull/1) merged commit `9ba5f74` into `main` as merge commit `e1a98b0`, and the branch was deleted on GitHub.
- You then edited `README.md`: realigned the Scripts table columns and removed the trailing "…" after the static-host list.
- Committed as `0f6974e` "docs: tidy README scripts table and deployment note" on the same local branch and pushed. This **re-created** `feat/footer-and-contact-form-updates` on GitHub with this one new commit on top of `9ba5f74`.
- To get it into `main`, open a new PR from the branch. It only contains the README change.

## Follow-up: production-readiness commit

- **Branch:** `chore/production-readiness`, created from `feat/footer-and-contact-form-updates` @ `0f6974e`. Pushed to origin; `main` untouched.
- **Commit:** `71c1a50` "Production readiness: performance, SEO and security hardening". 57 files changed, 726 insertions, 360 deletions.
- **Contents:** route code-splitting, framer-motion removed, JPG→WebP, per-page SEO tags + JSON-LD, robots.txt, sitemap, share image/icons/manifest, security headers/CSP in `vercel.json`, `npm audit fix`, contact form limits. Full details: `novacoat-production-readiness-2026-11-14.md`.
- **Checks before committing:** `.env` not staged. The Web3Forms key doesn't appear anywhere in the staged diff. `myDocs/` left out.
- **Note:** the README commit `0f6974e` is not in `main` yet, so a PR from `chore/production-readiness` into `main` contains **both** the README commit and this one. Merge only this PR, and close the README branch's PR if one gets opened.
- Open a PR: https://github.com/dreamlytix-technologies/novacoat.co.in/pull/new/chore/production-readiness

## Follow-up: myDocs committed

- At your request, the `myDocs/` folder (these 9 dated work notes) is committed on `chore/production-readiness` as a separate `docs:` commit, right after `71c1a50`, and pushed.
- Checked before committing: no Web3Forms key and no personal email in any doc.

## Next steps

- ~~Open a pull request~~: done (PR #1, merged). For the README change, open a new PR: https://github.com/dreamlytix-technologies/novacoat.co.in/pull/new/feat/footer-and-contact-form-updates
- Vercel usually builds a preview deployment for the branch. Check the footer, phone field and dropdown there before merging.
- **Production contact form:** make sure `VITE_WEB3FORMS_KEY` is set in Vercel's environment variables. Otherwise the live form returns 400 too. See `novacoat-contact-form-400-2026-11-14.md`.
- GitHub reports 43 Dependabot vulnerabilities on the default branch (23 high, 17 moderate, 3 low). They're unrelated to this change but worth a separate pass.
