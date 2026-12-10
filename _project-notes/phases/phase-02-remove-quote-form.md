# Phase 2: Remove the Jobber quote form + new Contact page + dead form API

**Branch:** `phase-02-remove-quote-form`
**Prerequisite:** Phase 1 merged and live (start from an updated `master`).
**Goal:** No path on the site opens the dead Jobber form. `/contact-us` shows phone + email only. Dead form-handler code and its env vars are gone. The site still builds and deploys.

## Jordan's answers (2026-12-10)
- Keep the bottom bar with **only** the call + email icons (option "Default" in row #2 below). Its email → `office@stcroixelectricinc.com`.
- Keep the "Request a Quote" labels, **as long as every one points to `/contact-us` or the tel link and nothing opens the Jobber embed.** Verify each one.
- The `tel:` fix was **already done in Phase 1** (skip it here; re-grep for `tel:+61` to confirm).
- **Added:** in `app/layout.js`, set `metadataBase` to `new URL('https://stcroixelectricinc.com')`.

## What the "Request Quote form" actually is
A **Jobber embedded work-request form** (`clienthub.getjobber.com`, clienthub id `865b975f-b671-4d76-ae80-2510533643a8`). The JS loads from Jobber's CloudFront into a modal. It is opened by `FillOutFormButton`. Separately, `pages/api/submitContactForm.js` is an **older** custom form handler (Sanity + Gmail/Nodemailer) whose UI was deleted in Nov 2024 (commit `f3e7945`). Nothing calls it.

## Inventory: every entry point (audited 2026-12-10)
| # | Where | What | Action |
|---|---|---|---|
| 1 | `app/layout.js` L3 + L33 | Renders `<RequestQuoteNow />`, the fixed bottom bar on **every page** | Depends on the decision in OPEN-ITEMS (default: keep the bar, see #2) |
| 2 | `app/components/utils/modals/RequestQuoteNow.js` | Bar: `FillOutFormButton "Request Quote"` + phone icon + email icon (gmail) + a commented-out `/contact-us` link | **Default:** remove the `FillOutFormButton` import/usage and the commented-out block; keep the phone + email icons (email → office@ if approved). **Fix the phone href `tel:+6124309156` → `tel:+16124309156`.** As written, `+61…` dials an Australian number on mobile. **Alt:** delete the component and its import in layout.js. |
| 3 | `app/contact-us/page.js` | "Request a Quote Now" heading, estimate copy, `FillOutFormButton "Fill Out Form"` | Rewrite the page (below) |
| 4 | `app/components/utils/jobber-form-embed/FillOutFormButton.js` | The form itself | **Delete the file** (and its now-empty folder) |
| 5 | `app/components/utils/modals/ModalOverlay.js` | `QuoteModalOverlay` export, unused anywhere | Delete only that export; keep `MobileNavbarModalOverlay` (used by mobile nav) |
| 6 | `pages/api/submitContactForm.js` | Dead API route (Sanity + Nodemailer) | **Delete.** The `pages/` folder then becomes empty; remove it. |
| 7 | `utils/nodemailer/transporter.js` | Used only by #6 | **Delete** |
| 8 | `package.json` deps `nodemailer`, `multiparty` | nodemailer is used only by #7; multiparty is imported nowhere | `npm uninstall nodemailer multiparty` (lockfile updates; commit both files) |
| 9 | `app/globals.css` `.form-container/.form-label/.form-input` | Unused CSS classes from the old form | **Leave** (harmless; log only) |

**Links that point at `/contact-us` stay** (the Contact page remains, now as phone/email): nav "Contact Us" (desktop, mobile, footer via `data/navigationLinks.js`), the home hero "Get Started Now" (`LandingHero.js`), and the service pages' "Request a Quote Now" ×2 (`ServicePageLayout.js`). After this phase they lead to call/email, so they no longer open a form. Relabeling is optional (see OPEN-ITEMS); the default is to leave them.

**Other phone-collecting forms:** none. After #2–#4 there is no `<form>`/`<input>` anywhere in the site, so the SMS consent disclosure is **not needed**. Re-grep to confirm: `grep -rniE "<form|<input|textarea" app`.

**Env vars tied only to the form** (Jordan removes these in Vercel → Settings → Environment Variables, and in local `.env.local`, after the phase is live):
- `EMAIL_USER`, `EMAIL_PASS` (Gmail credentials for Nodemailer. **Also revoke the Gmail app password** in that Google account.)
- `CLIENT_EMAIL`
- Sanity vars (`SANITY_PROJECT_ID`, `SANITY_API_TOKEN`) are not form-only but are equally dead. Remove them too, and revoke the token in Sanity if that project still exists.

## New Contact page (`app/contact-us/page.js`)
Keep `PageContainer`, `Heading`, `SubHeading` and the existing "Reach Out Directly" link styling (it already has `FiPhone`/`FiMail` links). Content:
- Heading: **"Contact Us"**
- Short line (proposed, editable): "Call or email us and we'll be happy to help with your project or set up a free estimate."
- Phone: **(612) 430-9156**, `href='tel:+16124309156'` (current code has `tel:+6124309156`, which a phone reads as country code +61, Australia; fix it here)
- Email: **office@stcroixelectricinc.com**, `href='mailto:office@stcroixelectricinc.com'`
- Remove the `FillOutFormButton` import and the unused `ParagraphLarge` import. Update `metadata.description` to "Call or email St. Croix Electric."
- `export const revalidate = 10` can stay (harmless; no cleanup sprees).

## Steps
1. `git checkout master && git pull && git checkout -b phase-02-remove-quote-form`
2. Apply #2–#8 and the Contact page rewrite.
3. `grep -rniE "FillOutFormButton|jobber|clienthub|RequestQuote|QuoteModal|submitContactForm|nodemailer|multiparty" app pages utils data package.json`: only expected hits may remain (the `RequestQuoteNow` name if the bar is kept).
4. `npm run build` passes. `/api/submitContactForm` is gone from the route list.
5. `npm run dev`: check `/`, `/contact-us`, `/what-we-do` and the bottom bar on mobile + desktop. Tap targets are `tel:`/`mailto:`.
6. Commit, push the branch, Jordan checks the Preview, merge on Jordan's go.
7. Jordan removes the env vars and revokes the credentials listed above.

## Acceptance checks
- [ ] No button/link anywhere opens a Jobber modal; no request to `clienthub.getjobber.com` or `d3ey4dbjkt2f6s.cloudfront.net` on any page (DevTools → Network)
- [ ] `/contact-us` shows (612) 430-9156 (tel link) and office@stcroixelectricinc.com (mailto link)
- [ ] `POST /api/submitContactForm` returns 404 on the Preview
- [ ] No `<form>`/`<input>` remains (or, if one does, it has the SMS consent disclosure + privacy link from OPEN-ITEMS)
- [ ] `npm run build` passes; the Preview works; production verified on both domains
- [ ] Phase 1 legal pages and footer links are still intact

## Rollback
Revert the merge commit or use Vercel Instant Rollback.

## Handoff
*(fill in when done)*
