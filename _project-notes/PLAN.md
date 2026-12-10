# Plan

Deadline: legal pages live in production **2026-12-10** (Zoom number port: 2026-12-11 10:30 AM CST).

Rules for every phase:
- Start: `git checkout master && git pull && git checkout -b <branch>`.
- End: `npm run build` passes locally → push branch → Vercel Preview → Jordan verifies → Jordan says go → merge to `master` (= production) → verify on both domains.
- Each phase leaves the site deployable on its own. Minimum changes only.
- Fill in the phase file's **Handoff** section and update `OPEN-ITEMS.md`, `DECISIONS.md` and `SESSION-LOG.md` before ending.

| # | Phase | Branch | Size | Status |
|---|---|---|---|---|
| 0 | Audit + plan (Session 1) | none | | ✅ Done 2026-12-10 |
| 1 | [Node 24 + legal pages + footer links](phases/phase-01-node-and-legal-pages.md) | `phase-01-node-legal` | Small: 1 new file, 4 edits (incl. tel: fix) | 🟨 Pushed 2026-12-10. The first Preview failed (Vercel was still on Node 20.x); Jordan fixed the setting to 24.x and redeployed. Jordan **approved the Preview** 2026-12-10 → merged to `master` (production) ✅. Live checks pass on `www`; the bare domains 308 → `www` (OPEN-ITEMS Q9). |
| 2 | [Remove Jobber quote form + new Contact page + dead form API](phases/phase-02-remove-quote-form.md) | `phase-02-remove-quote-form` | Small: ~4 edits, 3 deletions, 2 dep removals | ⬜ Ideally today, right after Phase 1 is live |
| 3 | [Deferred cleanup (Sanity leftovers, dead code)](phases/phase-03-deferred-cleanup.md) | `phase-03-cleanup` | Small | ⏸ **Not approved.** Only if the rebuild is delayed and Jordan asks. |

Why this order and grouping:
- **Node needs no code change.** HEAD builds cleanly on Node 22 and 24. Jordan flips the Vercel setting before pushing the Phase 1 branch, and the Phase 1 Preview proves Node + legal pages together. A separate "Node only" phase would just be an extra deploy cycle on deadline day.
- Phase 1 is only what Zoom checks. It is kept as small as possible so it ships first.
- Phase 2 is separate so that a problem there can't block the legal pages. Both fit easily in one session each (~30–60k tokens).
- Phase 3 exists so the cleanup is written down, not so it gets done.
