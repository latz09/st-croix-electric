# Decisions log

Newest at the bottom. Format: date: decision, then why.

- **2026-12-10: Minimum-change policy for all work.** The client is likely moving to a full rebuild, so we patch only what's needed and log everything else in OPEN-ITEMS.
- **2026-12-10: Node → 24.x in the Vercel project settings (Jordan sets it; fallback 22.x).** Vercel discontinued Node 20.x on 2026-09-30, so no builds could deploy. A clean `npm ci` + `next build` of HEAD was verified on Node 22.24.0 and 24.24.0 with **zero code changes** (Next 14.2.13 requires only `>=18.17`). We chose 24.x over 22.x because Node 22 leaves maintenance in April 2027 and Vercel will likely retire it later in 2027, while 24.x is supported into 2028. That matters if the rebuild slips.
- **2026-12-10: No `engines` field / `.nvmrc` added.** No Node pin exists in the repo today, so the Vercel project setting is the single control. Adding one would be an extra change with no benefit before the rebuild.
- **2026-12-10: No Next.js upgrade now.** Not required for Node 24. The critical advisories (Image Optimization RCE etc.) need Next 15.5.28+/React 19, a major upgrade that belongs in the rebuild. `next@14.2.35` was verified to build as a fallback if Vercel ever blocks the old version. See OPEN-ITEMS → Security.
- **2026-12-10: No route move for the privacy policy.** It already lives at `app/legal/privacy-policy/page.js` = `/legal/privacy-policy`, so no 308 redirect is needed.
- **2026-12-10: Verbatim legal text is rendered from single string constants, with no JSX interpolation.** React's server HTML inserts `<!-- -->` between adjacent text nodes, which would break Zoom's electronic exact-match check.
- **2026-12-10: Node + legal pages + footer combined into Phase 1; form removal is Phase 2.** Node needs no code change, so one Preview proves both. The form removal is separate so it can't block the Zoom-critical pages.
- **2026-12-10: Links to `/contact-us` are kept.** The Contact page remains (phone + email), so those links are no longer form entry points. Labels stay unless Jordan says otherwise (OPEN-ITEMS Q7).
- **2026-12-10: Jordan sets Vercel Node to 24.x. Stay on `next@14.2.13`.** Bump to `next@14.2.35` (+ `eslint-config-next@14.2.35`) **only if Vercel refuses the deploy.**
- **2026-12-10: Privacy policy contact email → `office@stcroixelectricinc.com`; Effective Date → December 10, 2026** (Q1, Q2).
- **2026-12-10: ToS = the Phase 1 draft, kept SMS-focused and short.** No warranty, liability, indemnity or governing-law clauses. The carrier line reads exactly "Carriers are not liable for delayed or undelivered messages." Jordan reviews the wording on the Preview (Q3).
- **2026-12-10: Domains are Jordan's.** Claude does not touch Vercel domain config. Post-deploy curl checks report HTTP status and any redirect for each URL (Q4).
- **2026-12-10: The `tel:` fix moves from Phase 2 to Phase 1.** Every `tel:+6124309156` becomes `tel:+16124309156`.
- **2026-12-10: Every Zoom-required paragraph renders as one plain text string with no inline elements** (no links, `<strong>` or other markup inside it). The email in the ToS verbatim paragraph is **not** linked; a mailto link may only appear on a separate line.
- **2026-12-10: Phase 2 answers (Q5–Q7):** keep the bottom bar with only the call + email icons; switch its email to office@; keep the "Request a Quote" labels as long as every one points to `/contact-us` or the tel link and nothing opens the Jobber embed. **Also in Phase 2:** set `metadataBase` to `https://stcroixelectricinc.com`.
- **2026-12-10: Phase 3 is not approved.**
- **2026-12-10: No Next bump after the failed Preview.** It failed because the Vercel Node setting was still 20.x (the change hadn't saved), not because of the Next version. Jordan set 24.x and redeployed. Lesson: after changing Vercel's Node version, confirm it in the build log.
- **2026-12-10: Q9 resolved: bare domains are canonical.** In Vercel → Domains, both bare domains (`stcroixelectricinc.com`, `saintcroixelectric.com`) now serve Production and both `www` domains 308-redirect to the bare domain. No DNS changes. Zoom's bare-domain URLs now return 200 directly.
- **2026-12-10: Phase 1 complete.** `check-live.sh` passed all checks on `stcroixelectricinc.com` and `saintcroixelectric.com`.
- **2026-12-10: Vercel's "DNS Change Recommended" notice (all four domains) is deferred.** The current records work and email runs on these domains. Logged in OPEN-ITEMS; no action.
