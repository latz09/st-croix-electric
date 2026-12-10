# Phase 3: Deferred cleanup (NOT APPROVED, do not start unless Jordan asks)

**Branch:** `phase-03-cleanup`
**Goal:** Remove the remaining Sanity leftovers and obviously dead code, but only if the rebuild is delayed long enough to justify touching the site again. Otherwise the rebuild replaces all of this.

## Candidate tasks (each optional; Jordan picks)
1. **Sanity removal**
   - `npm uninstall @sanity/client`
   - Delete `utils/cms/sanityConnection.js`, `utils/cms/fetchContent.js` (verify with grep that nothing imports them after Phase 2)
   - Delete `data/queries/**` (9 GROQ files, imported nowhere)
   - `next.config.mjs`: remove the `cdn.sanity.io` `images.remotePatterns` entry (no image on the site uses it; it lets `/_next/image` fetch from Sanity's CDN). If the config ends up empty, leave `const nextConfig = {}`.
   - Remove the Sanity env vars in Vercel if not already done in Phase 2.
2. **`metadataBase`** in `app/layout.js`: `https://st-croix-electric.vercel.app/` → the primary production domain (Jordan picks which). This affects OG/Twitter image URLs.
3. **Next.js security patch** (only if Jordan decides; see DECISIONS/OPEN-ITEMS): `next@14.2.35` + `eslint-config-next@14.2.35`. This fixes the 14.x-line advisories but not the Image Optimization RCEs (those need 15.5.28+ / React 19, which is rebuild territory).
4. Delete the unused `.form-*` classes in `app/globals.css`.

## Acceptance checks
- [ ] `grep -rni sanity --exclude-dir=node_modules --exclude-dir=.next .` returns only `_project-notes` hits
- [ ] `npm run build` passes; Preview verified; production verified on both domains

## Handoff
*(fill in when done)*
