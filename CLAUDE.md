# CLAUDE.md

Before doing anything, read `_project-notes/README.md`, `PLAN.md`, `OPEN-ITEMS.md` and the latest `SESSION-LOG.md` entry. Then work only on the phase you're told to work on.

Standing rules (details in `_project-notes/README.md`):
- Minimum changes only. Client is likely moving to a full rebuild. No refactors, cleanup sprees or dependency upgrades beyond what the phase calls for.
- One branch per phase. Never push to `master` without Jordan's explicit say-so. **Pushing to `master` deploys to production** (Vercel Git integration).
- Every phase ends: `npm run build` passes locally → Vercel PREVIEW deploy → Jordan verifies → production.
- Never commit secrets (`.env.local` is gitignored; keep it that way).
- Legal text that Zoom checks must be copied VERBATIM from the phase file, as a single string literal. No `{interpolation}` inside it, no re-typed quotes.
- Update the phase file's Handoff section, `OPEN-ITEMS.md`, `DECISIONS.md` and `SESSION-LOG.md` before ending a session.
