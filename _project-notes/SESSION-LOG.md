# Session log

One short entry per session, newest at the bottom.

## 2026-12-10: Session 1: Audit + plan (no site code changed)
- **Phase:** 0 (audit/plan)
- **Done:** Audited the codebase (stack, routes, footer, contact page, Jobber quote form, privacy policy, Sanity leftovers, emails, secrets, npm audit). Verified a clean install + build of HEAD on Node 22 and Node 24 in a scratch copy (no code changes needed), and verified `next@14.2.35` also builds as a fallback. Created `_project-notes/` (README, PLAN, phases 01–03, OPEN-ITEMS, DECISIONS, this log) and root `CLAUDE.md`. Nothing committed; notes are untracked.
- **Found:** The privacy policy is already at `/legal/privacy-policy`. The "quote form" is a Jobber embed (`FillOutFormButton`) opened from the Contact page and the fixed bottom bar on every page. `/api/submitContactForm` is dead Sanity/Nodemailer code. The phone `tel:` links dial +61 (Australia). Next 14.2.13 has critical advisories (logged, not fixed). No secrets in git. Local `master` was 1 commit behind origin.
- **Next:** Jordan answers Q1–Q4 in OPEN-ITEMS, sets Vercel Node to 24.x, approves the plan → Session 2 does Phase 1 (ship today), then Phase 2.

## 2026-12-10: Session 2: Phase 1 (legal pages + footer + tel: fix)
- **Phase:** 1
- **Done:** Recorded Jordan's answers to Q1–Q7 (OPEN-ITEMS, DECISIONS, Phase 2 file; Phase 2 gains `metadataBase`; Phase 3 not approved). Pulled master (ff to `d41e2b5`) and created `phase-01-node-legal`. Added the privacy SMS section + office@ + new date + metadata, created the ToS page, added the footer "Privacy Policy | Terms of Service" row, and fixed both `tel:+61…` links. Build passes on Node 26 and 24. The built-HTML verbatim check passes. Added `_project-notes/check-live.sh` (post-deploy curl check) and tested it locally. Committed and pushed the branch (`4ad0101`) → **the Vercel Preview FAILED.** Cause (found by Jordan): the Vercel Node setting was still 20.x. Jordan set 24.x and redeployed; no code change and no Next bump. Jordan approved → `master` fast-forwarded to `c44275b` → production `success`. `check-live.sh`: the bare domains 308 → `www` (OPEN-ITEMS Q9); the `www` hosts pass every check. An earlier accidental push of the branch at `d41e2b5` (unchanged master; the PowerShell commit-message quoting broke) got no Vercel status.
- **Next:** Jordan checks the Preview (Node 24.x in the build log, ToS wording) → go → merge to `master` → run `check-live.sh`. Then Phase 2.
