# St. Croix Electric website: project notes

Start here. Then read `PLAN.md`, `OPEN-ITEMS.md` and the latest entry in `SESSION-LOG.md`.

## Context

- **Client:** St. Croix Electric, Inc. (electrical contractor, Minnesota). Owner: Nik Lewandowski.
- **Developer:** Jordan, Latz Web Design. Built late 2024, launched Dec 2024. One of Jordan's earliest builds: expect inconsistent code. Verify before changing anything.
- **Domains:** `saintcroixelectric.com` and `stcroixelectricinc.com` both point at this one Vercel project. **Email runs on these domains: never plan DNS changes.** Jordan manages the Vercel domain settings by hand.
- **Hosting:** Vercel team owned and billed by the client (Nik = Owner, Jordan = member). Repo: `github.com/latz09/st-croix-electric` (Jordan's GitHub). Default branch is **`master`** (not `main`).
- **Content:** No CMS. Sanity was removed in June 2026 and all content was baked into code (`data/*.js` and inside `app/**/page.js`). Sanity *leftovers* still exist (see OPEN-ITEMS).
- **Rebuild pending:** the client is likely moving to a full rebuild (proposal pending). **MINIMUM CHANGES.** Patch what's needed, log what's ugly, move on.

### Why the December 2026 work exists
The client is porting the business phone to **Zoom Phone on Dec 11, 2026 at 10:30 AM CST**. Zoom must approve their SMS campaign and electronically checks these URLs for specific wording:
- `/legal/privacy-policy`: existing page plus a new SMS section (verbatim text in `phases/phase-01-*.md`)
- `/legal/terms-of-service`: new page (verbatim text in `phases/phase-01-*.md`)

Both must work on both domains. The Jobber "Request Quote" form was shut off by the client, so it is being removed and the Contact page becomes phone + email only.

## Stack (audited 2026-12-10)

| Thing | Version / detail |
|---|---|
| Next.js | 14.2.13 (App Router, plus one legacy `pages/api` route). The 14.x line is end of life; the last release is 14.2.35. |
| React / React DOM | 18.3.1 |
| Styling | Tailwind 3.4.7. Custom colors only: `primary #C4203B`, `secondary #FFD41C`, `dark #211F20`, `light #FFFFFF` (the default palette is replaced, so e.g. `text-gray-500` does nothing) |
| Animation | framer-motion 11.3.21 |
| Icons | react-icons 5.3.0 |
| Analytics | @vercel/analytics 1.4.1 (in `app/layout.js`) |
| Font | Montserrat via `next/font/google` |
| Lint | eslint 8 + eslint-config-next 14.2.5 (`next build` runs lint) |
| Node | No pin anywhere: no `engines`, `.nvmrc`, `.node-version` or `vercel.json`. The Vercel project setting is the only control. Builds verified clean on Node 22.24 and 24.24 (see DECISIONS). |
| Lockfile | `package-lock.json`, lockfileVersion 3. Use npm. |
| Unused deps | `@sanity/client`, `nodemailer` (used only by the dead API route), `multiparty` (imported nowhere) |

## Routes

All App Router pages are static (prerendered). `revalidate = 10` exports are leftovers from the Sanity days and do nothing useful now.

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.js` | Hero (`LandingHero`, "Get Started Now" → `/contact-us`), intro, services, testimonials, team teaser |
| `/what-we-do` | `app/what-we-do/page.js` | Data: `data/services.js`. Layout: `ServicePageLayout` ("Request a Quote Now" links → `/contact-us`, ×2) |
| `/meet-the-team` | `app/meet-the-team/page.js` | Team data inline in the page (Nik, Caspar, Tamara) |
| `/see-our-work` | `app/see-our-work/page.js` | 20 gallery images inline |
| `/why-choose-us` | `app/why-choose-us/page.js` | Testimonials from `data/testimonials.js` |
| `/contact-us` | `app/contact-us/page.js` | Currently: "Request a Quote Now" + Jobber form button + phone/email |
| `/legal/privacy-policy` | `app/legal/privacy-policy/page.js` | **Already at the required route.** White card on `bg-primary/5`. No `metadata` export. |
| `/legal/terms-of-service` | *(created in Phase 1)* | |
| `/api/submitContactForm` | `pages/api/submitContactForm.js` | **Dead** (removed in Phase 2). Old Sanity + Nodemailer form handler; no UI calls it; it would 500 if called. |
| `/opengraph-image.jpg` | `app/opengraph-image.jpg` | |

No `middleware.js`, no `redirects`/`rewrites` in `next.config.mjs`, and no host-based logic. Both domains serve identical content.

## Key files

- `app/layout.js`: root layout. Renders `NavigationContainer`, **`RequestQuoteNow`** (fixed bottom bar on every page), page, `Footer`, `Analytics`. `metadataBase` is hardcoded to `https://st-croix-electric.vercel.app/`.
- `app/components/navigation/Footer.js`: footer on every page. The privacy link is in the `CopyRight` sub-component.
- `data/navigationLinks.js`: nav links shared by desktop nav, mobile nav and footer.
- `app/components/utils/modals/RequestQuoteNow.js`: sticky bottom bar with "Request Quote" (Jobber) + phone icon + email icon (gmail).
- `app/components/utils/jobber-form-embed/FillOutFormButton.js`: **the quote form.** A button that opens a modal and injects Jobber's embed script (clienthub id `865b975f-…`). The "form the client shut off" is this Jobber work-request form.
- `app/components/utils/modals/ModalOverlay.js`: mobile-nav overlay (used) + `QuoteModalOverlay` export (unused).
- `app/components/utils/typography/Typography.js`: `Heading`, `SubHeading`, `Paragraph`, etc.
- `app/components/utils/animations/PageContainer.js`: client-side fade-in `<main>` wrapper used by most pages (not by the privacy policy).
- `utils/cms/*`: Sanity leftovers (`sanityConnection.js` is fully commented out; `fetchContent.js` is unused).
- `utils/nodemailer/transporter.js`: used only by the dead API route.
- `data/queries/**`: 9 unused GROQ query files (Sanity leftovers).

## Run / build locally

```bash
git checkout master && git pull         # local was 1 commit behind origin on 2026-12-10
npm ci                                  # or npm install
npm run dev                             # http://localhost:3000
npm run build                           # must pass before any push
```

- Local machine Node is 26.x. To build under a specific Node without nvm: `npx -y -p node@24 -- node node_modules/next/dist/bin/next build`. The `npx -p node@XX -- npm …` form is broken on Windows, so run npm with the system Node.
- Expected harmless build warnings: missing `sharp` (Vercel handles image optimization) and "caniuse-lite is outdated".
- No env vars are needed to build. `.env.local` (gitignored, never committed, verified via git history) holds only Sanity and Nodemailer creds for the dead code.
- Check the prerendered HTML after a build: `.next/server/app/legal/privacy-policy.html`, `.next/server/app/legal/terms-of-service.html`.

## Deploy flow

- Vercel Git integration: **a push to `master` = production deploy.** A push to any other branch = Preview deploy (Vercel posts the preview URL on the GitHub commit/PR).
- Process per phase: branch `phase-0N-<name>` → `npm run build` → push branch → Jordan checks the Preview → Jordan approves → merge to `master` → production → verify on both domains.
- The Node version is set in Vercel → Project → Settings → Build and Deployment → Node.js Version (Jordan does this; recommended **24.x**, see DECISIONS).
- Domains are configured in Vercel → Project → Settings → Domains (Jordan only; no DNS changes).

## Note files in this folder

- `PLAN.md`: phases and status
- `phases/phase-0N-*.md`: per-phase goal, files, steps, acceptance checks, Handoff
- `OPEN-ITEMS.md`: checkbox list of open items and observations (mark done with date; never delete)
- `DECISIONS.md`: dated decision log
- `SESSION-LOG.md`: one entry per session
