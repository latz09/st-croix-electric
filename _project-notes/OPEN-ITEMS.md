# Open items

Checkbox list. Mark done as `- [x] … (done YYYY-MM-DD)`. Never delete items.

## Questions for Jordan (before Phase 1 / Phase 2)
- [x] **Q1 (Phase 1): Privacy policy contact email.** It currently says `stcroixelectricinc@gmail.com`; the new ToS verbatim text uses `office@stcroixelectricinc.com`. Switch the privacy page to office@ for consistency? *(Recommended: yes. It's one line in a file we're already editing.)* (done 2026-12-10: **Yes**, change to `office@stcroixelectricinc.com`.)
- [x] **Q2 (Phase 1): Privacy policy "Effective Date".** Currently "September 20, 2024". Change to "December 10, 2026"? *(Recommended: yes, since the policy content changes.)* (done 2026-12-10: **Yes**, "December 10, 2026".)
- [x] **Q3 (Phase 1): Approve the ToS copy** drafted in `phases/phase-01-node-and-legal-pages.md` (the non-verbatim parts). (done 2026-12-10: **Build with the draft.** Jordan reviews it on the Preview. Keep it SMS-focused and short. No warranty, liability, indemnity or governing-law clauses. Include the line "Carriers are not liable for delayed or undelivered messages.")
- [x] **Q4 (Phase 1): Domain redirects.** In Vercel, does one domain (or `www`) redirect to the other, or does each serve the site directly? Zoom verifies specific URLs. If Zoom was given `stcroixelectricinc.com/...` and that domain 308-redirects elsewhere, confirm Zoom accepts a redirect, or make that domain serve directly (a Vercel Domains setting, not DNS). (done 2026-12-10: **Jordan checks the Vercel domain settings himself. Claude doesn't touch domain config.** The post-deploy curl checks flag any redirect.)
- [x] **Q5 (Phase 2): Bottom "Request Quote" bar** (fixed on every page). Keep it with only the call + email icons, or remove it entirely? *(Recommended: keep call/email; useful on mobile.)* (done 2026-12-10: **Keep it with only the call + email icons.**)
- [x] **Q6 (Phase 2): Email in the bottom bar.** Change gmail → office@ along with the Contact page? *(Recommended: yes, same file is being edited.)* (done 2026-12-10: **Yes**, switch to office@.)
- [x] **Q7 (Phase 2): CTA labels.** Keep "Request a Quote Now" (service pages ×2) and "Get Started Now" (home hero), which now lead to the phone/email Contact page? *(Recommended: keep. They still make sense, and it's the minimal change.)* (done 2026-12-10: **Keep the "Request a Quote" labels**, on the condition that every one points to the Contact page (`/contact-us`; Jordan wrote "/contact") or to the tel link, and nothing opens the Jobber embed.)
- [ ] **Q8 (Phase 2): Is the gmail inbox `stcroixelectricinc@gmail.com` still monitored?** This decides how urgent the remaining email cleanup is.

- [ ] **Q9 (after Phase 1, 2026-12-10): The bare domains 308 to `www`.** `stcroixelectricinc.com` → `www.stcroixelectricinc.com` and `saintcroixelectric.com` → `www.saintcroixelectric.com` on every path. The `www` URLs serve 200 with all Zoom text. Jordan decides: give Zoom the `www.` URLs, confirm Zoom follows a 308, or make the bare domains serve directly in Vercel → Domains (no DNS change). (done 2026-12-10: **Resolved in Vercel.** Both bare domains now serve Production directly and both `www` domains 308-redirect to the bare domain. No DNS changes. `check-live.sh` passed all checks on `stcroixelectricinc.com` and `saintcroixelectric.com` on 2026-12-10. **Phase 1 is complete.**)
- [ ] **Vercel shows "DNS Change Recommended" on all four domains** (2026-12-10). The current records work. Logged for later; **do not act on it** (email runs on these domains; DNS is Jordan's call).

## Security
- [ ] **Next.js 14.2.13 has critical `npm audit` advisories**, including unauthenticated RCE in the Image Optimization API (SVG/AVIF) and many DoS/cache-poisoning issues. Next 14.x is end of life; 14.2.35 (the last 14.x) fixes some, but the RCEs need **15.5.28+** (React 19 = major upgrade). Assessment: most advisories need features this site doesn't use (middleware, rewrites, Server Actions, self-hosting, Windows hosting), and on Vercel `next/image` optimization runs on Vercel's own image service rather than the app's Next optimizer, so real-world exposure is likely low. **Not fixed now per the minimum-change rule.** Strong argument for the rebuild; if the rebuild slips, do a 15.x/16.x upgrade. *(Possible risk: if Vercel starts blocking deploys of a vulnerable Next version, Phase 1 could fail to deploy. The fallback is `npm install next@14.2.35 eslint-config-next@14.2.35`. Verified on 2026-12-10 to build cleanly on Node 24 with no code changes. Use it only if Vercel blocks the deploy.)*
- [ ] `nodemailer` 6.9.14 and `multiparty` 4.2.3 have high-severity advisories. They are only used by dead code and get removed in Phase 2.
- [ ] Dev-only/transitive advisories: postcss, nanoid, source-map-js, follow-redirects. Build-time only; ignore until the rebuild.
- [ ] **Credentials to revoke after Phase 2:** the Gmail app password behind `EMAIL_USER`/`EMAIL_PASS` and the Sanity API token (`SANITY_API_TOKEN`). These exist in local `.env.local` and probably in Vercel env vars. **No secrets were ever committed to git** (verified: the old `env-local-template` had blank values; `.env*.local` is gitignored).
- [ ] `utils/nodemailer/transporter.js` sets `tls.rejectUnauthorized: false`. This file is deleted in Phase 2.
- [ ] `/api/submitContactForm` is a live public endpoint that returns 500 (it calls an undefined `sanityClient`). Removed in Phase 2.

## Sanity leftovers (Sanity was removed June 2026; these remain)
- [ ] `package.json`: `@sanity/client` ^6.21.1 (installed, imported nowhere live)
- [ ] `next.config.mjs`: `images.remotePatterns` allows `cdn.sanity.io`
- [ ] `utils/cms/sanityConnection.js`: entirely commented out, but still imported by `fetchContent.js` and `pages/api/submitContactForm.js` (`sanityClient` is undefined; the build only warns)
- [ ] `utils/cms/fetchContent.js`: unused
- [ ] `data/queries/**`: 9 GROQ query files, imported nowhere
- [ ] `pages/api/submitContactForm.js` writes to Sanity (removed in Phase 2)
- [ ] Env vars `SANITY_PROJECT_ID`, `SANITY_API_TOKEN` (`.env.local`, probably Vercel)
- [ ] `data/services.js` images use the Sanity-shaped `image.asset.url` structure (works; cosmetic)
- [ ] `revalidate = 10` exports on pages (ISR left over from CMS fetching; pointless now, harmless). Also exported from a non-page component `MeetOurTeam.js`, where it has no effect.
→ Removal is written up in `phases/phase-03-deferred-cleanup.md` (not approved).

## Email addresses found on the site (2026-12-10)
| Address | Where |
|---|---|
| `stcroixelectricinc@gmail.com` | `app/contact-us/page.js` L48 (`mailto:` href) and L53 (visible text) |
| `stcroixelectricinc@gmail.com` | `app/components/utils/modals/RequestQuoteNow.js` L25 (bottom bar `mailto:`, every page) |
| ~~`stcroixelectricinc@gmail.com`~~ | `app/legal/privacy-policy/page.js` L3: **changed to office@ in Phase 1** (2026-12-10) |
| `office@stcroixelectricinc.com` | Privacy policy + ToS (Phase 1); Contact page + bottom bar in Phase 2 |
| env `CLIENT_EMAIL`, `EMAIL_USER` | form notification addresses in `.env.local`/Vercel (values not recorded here) |
- [ ] Decide on and replace remaining outdated addresses (partly covered by Q1/Q6).

## Out of scope: pending the rebuild decision
- [ ] **Team page** (`app/meet-the-team/page.js`, data inline): replace Tamara Tillery with **Cate Carlson, Office Manager**; remove **Caspar Moore**; add **Spencer** and **Dominic** (likely more changes). Photos: `public/images/content/{Nik.jpg,Caspar.png,Tamara.jpg}`.
- [ ] Testimonials mention Caspar by name (`data/testimonials.js` ~L86). This is a customer quote, so probably leave it, but note it.
- [ ] `metadataBase` = `https://st-croix-electric.vercel.app/` (layout.js). OG/Twitter image URLs point at the vercel.app domain, not the real domain. There are no canonical tags.
- [x] Wrong phone href `tel:+6124309156` (dials +61, Australia) in `contact-us/page.js` and `RequestQuoteNow.js`. ~~Fixed in Phase 2.~~ **Moved into Phase 1** (Jordan, 2026-12-10). (done 2026-12-10 on branch `phase-01-node-legal`: contact-us L39, RequestQuoteNow L21; live once merged)
- [ ] `metadataBase` → `https://stcroixelectricinc.com`: **added to Phase 2** (Jordan, 2026-12-10).
- [ ] Privacy policy wording: "We may share generic aggregated demographic information … with our business partners, trusted affiliates, and advertisers". This is aggregated/non-personal and the new SMS paragraphs carve out mobile data, but a strict reviewer could flag it. Also mentions "newsletters" (none exist).
- [ ] Privacy and ToS pages have no `PageContainer`/`<main>` wrapper (fine; consistent with each other).
- [ ] Large unoptimized images in `public/images/content/` (e.g. Tamara.jpg 3.1 MB, gallery 0.6–2.5 MB each).
- [ ] `package.json` name is `starting-code`; README (updated June 2026) says "Next.js 13+" and "Node 18+", which are both inaccurate now.
- [ ] Gallery images have `alt: null` / generic alt text; the hero alt is "Hero Background"; the logo alt is "logo" (accessibility).
- [ ] Typos in class names (`transiton`, `object-to`, `place-items-stat`) mean those styles silently don't apply.
- [ ] `ServicePageLayout` uses `viewport={{ threshold }}` (not a framer-motion option; ignored).
- [ ] Unused `.form-*` classes in `globals.css`.
- [ ] Local `master` was 1 commit behind `origin/master` (README-only commit `d41e2b5`). Pull before branching.
