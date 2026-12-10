# Phase 1: Node 24 + legal pages + footer links

**Branch:** `phase-01-node-legal`
**Goal:** Builds work on Vercel again. `/legal/privacy-policy` has the SMS section, `/legal/terms-of-service` exists, and the footer on every page shows "Privacy Policy | Terms of Service". Live in production on both domains **today (2026-12-10)**.

## Before starting (Jordan, in Vercel)
1. Vercel → Project → Settings → Build and Deployment → **Node.js Version → `24.x`** → Save. (Fallback if anything misbehaves: `22.x`. Both were verified locally on 2026-12-10.)
2. Confirm Jordan's answers to the Phase 1 questions in `OPEN-ITEMS.md` (privacy contact email, effective date).

## Files to touch
| File | Change |
|---|---|
| `app/legal/privacy-policy/page.js` | Add an SMS section with the 3 verbatim paragraphs. Add a `metadata` export (title "Privacy Policy"). Update the effective date and, if approved, the contact email (see OPEN-ITEMS). |
| `app/legal/terms-of-service/page.js` | **New.** Same markup/classes as the privacy page. |
| `app/components/navigation/Footer.js` | In `CopyRight`, replace the single Privacy Policy link with `Privacy Policy | Terms of Service`. |
| `app/contact-us/page.js`, `app/components/utils/modals/RequestQuoteNow.js` | **Added 2026-12-10 (moved from Phase 2):** `tel:+6124309156` → `tel:+16124309156`. |

Nothing else. No package changes. No `engines` field (the Vercel setting is enough; see DECISIONS).

## Verbatim text rules (critical: Zoom checks electronically)
- Put each verbatim block in its own `const` **string literal** and render it as the **only child** of its `<p>`: `<p className='mb-4'>{SMS_SHARING}</p>`.
- **No `{businessName}` or other interpolation inside or next to the verbatim text.** React inserts `<!-- -->` between adjacent text nodes in server HTML, which would break an exact-string match.
- Copy from this file; don't retype. No smart quotes, no "fixed" punctuation. "St Croix Electric, Inc." (no period after St) in the ToS text is intentional and must stay. "St. Croix Electric uses SMS…" (with a period) in the privacy text is also intentional.

### Privacy Policy: verbatim blocks (add all three)
```
Mobile opt-in information, including phone numbers and SMS consent, will not be shared with third parties for marketing purposes. We use it only to send the messages you asked for.
```
```
St. Croix Electric uses SMS messaging for customer service, appointment scheduling, estimates, invoices, and project communications. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.
```
```
No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
```
Placement: new `<h2>` section **"SMS / Text Messaging"** directly after "Sharing of Information". Order: block 2 (what we use SMS for), then block 1, then block 3.

### Terms of Service: verbatim block (required)
```
You agree to receive information messages (appointment reminders, account notifications, etc.) from St Croix Electric, Inc. Message frequency varies. Message and data rates may apply. For help, reply HELP or email us at office@stcroixelectricinc.com. You can opt out at any time by replying STOP.
```

### Terms of Service: proposed page copy (Jordan to approve; non-verbatim parts may be edited)
Title: **Terms of Service for St. Croix Electric, Inc.**. Effective Date: December 10, 2026.

1. **Intro:** "These Terms of Service govern your use of this website and our SMS (text message) program. By using this website or opting in to receive text messages from us, you agree to these terms."
2. **SMS / Text Messaging Program:** the verbatim block above, as its own `<p>`.
3. **Purpose of Messages:** "We send text messages to customers for customer service, appointment scheduling and reminders, estimates, invoices, and project communications. We do not send marketing messages unless you have separately agreed to receive them."
4. **Message Frequency:** "Message frequency varies based on your account and project activity."
5. **Message and Data Rates:** "Message and data rates may apply, depending on your mobile carrier and plan."
6. **Opting Out (STOP):** "You can opt out at any time by replying STOP to any message. After you reply STOP, you will receive one final message confirming that you have been unsubscribed, and no further messages will be sent unless you opt in again."
7. **Help (HELP):** "For help, reply HELP to any message, email office@stcroixelectricinc.com, or call (612) 430-9156." (mailto + tel links)
8. **Carrier Disclaimer:** "Mobile carriers are not liable for delayed or undelivered messages."
9. **Privacy:** "Your information is handled as described in our Privacy Policy." with a visible `<Link href='/legal/privacy-policy'>Privacy Policy</Link>`.
10. **Changes to These Terms:** "We may update these Terms of Service from time to time. Changes will be posted on this page."
11. **Contact Us:** office@stcroixelectricinc.com / (612) 430-9156.

Markup: copy the privacy page's wrappers exactly (`flex justify-center items-center bg-primary/5 py-12` → `max-w-4xl … bg-light` card, `h1 text-2xl font-semibold mb-4`, `h2 text-xl font-semibold mb-2`, `p mb-4`). Server component (no `'use client'`). `export const metadata = { title: 'Terms of Service' }`.

### Footer
In `CopyRight` (Footer.js), replace the `<Link href='/legal/privacy-policy'>` block with one row:
`Privacy Policy | Terms of Service`, two `next/link` links to `/legal/privacy-policy` and `/legal/terms-of-service`, same `text-xs font-semibold` style, a `|` separator, `flex justify-center gap-2`. The footer is rendered from `app/layout.js`, so it appears on every page including `/`.

## Steps
1. `git checkout master && git pull && git checkout -b phase-01-node-legal`
2. Edit the privacy page, create the ToS page, and edit the footer as above.
3. `npm run build` must pass, and `/legal/terms-of-service` must appear in the route list as `○` (static).
4. Run the verbatim check (below). All lines must print `OK`.
5. `npm run dev` and eyeball `/`, `/legal/privacy-policy` and `/legal/terms-of-service` on desktop and mobile widths. Note that the fixed bottom quote bar still exists until Phase 2; the footer links must not be hidden behind it.
6. Commit (no secrets; `_project-notes/` + `CLAUDE.md` can go in this commit too). Push the branch. **Do not push to master.**
7. Jordan: confirm the Preview deployment built with Node 24.x (shown in the build log) and check the preview URLs.
8. On Jordan's go: merge to `master` → production. Run the live checks below.

## Acceptance checks
**Verbatim check against the build output** (run after `npm run build`, from the repo root):
```bash
node -e "
const fs=require('fs');
const pp=fs.readFileSync('.next/server/app/legal/privacy-policy.html','utf8');
const tos=fs.readFileSync('.next/server/app/legal/terms-of-service.html','utf8');
const checks=[
 [pp,'Mobile opt-in information, including phone numbers and SMS consent, will not be shared with third parties for marketing purposes. We use it only to send the messages you asked for.'],
 [pp,'St. Croix Electric uses SMS messaging for customer service, appointment scheduling, estimates, invoices, and project communications. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.'],
 [pp,'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.'],
 [tos,'You agree to receive information messages (appointment reminders, account notifications, etc.) from St Croix Electric, Inc. Message frequency varies. Message and data rates may apply. For help, reply HELP or email us at office@stcroixelectricinc.com. You can opt out at any time by replying STOP.'],
 [tos,'href=\"/legal/privacy-policy\"'],
];
checks.forEach(([h,s],i)=>console.log(h.includes(s)?'OK':'MISSING', i));
"
```
- [ ] All 5 checks print `OK`
- [ ] `npm run build` passes
- [ ] Footer shows "Privacy Policy | Terms of Service" on `/` and on at least one inner page, and both links work
- [ ] ToS has a visible link to `/legal/privacy-policy`
- [ ] The Preview build log shows Node 24.x
- [ ] **Production: run `bash _project-notes/check-live.sh`** (added 2026-12-10; supersedes the loop below). For both legal pages on `stcroixelectricinc.com` and `saintcroixelectric.com` it checks: HTTP 200, **no redirect** (redirects are not followed), and every required string present exactly in the raw HTML. It also checks that both homepages link to both legal pages.
- [ ] *(older version of the check)* each of these returns HTTP 200 (not a redirect loop, not a 404), and the page source contains the verbatim text:
  - `https://stcroixelectricinc.com/legal/privacy-policy` and `/legal/terms-of-service`
  - `https://saintcroixelectric.com/legal/privacy-policy` and `/legal/terms-of-service`
  - plus the `www.` variants of both domains
  ```bash
  for d in stcroixelectricinc.com www.stcroixelectricinc.com saintcroixelectric.com www.saintcroixelectric.com; do for p in privacy-policy terms-of-service; do printf "%s/%s -> " $d $p; curl -s -o /dev/null -w "%{http_code} %{url_effective}\n" -L "https://$d/legal/$p"; done; done
  ```
  If a domain 308-redirects to the other one in Vercel, it will show the final URL. Jordan decides whether that is acceptable for Zoom (see OPEN-ITEMS).

## Rollback
Revert the merge commit on `master`, or use Vercel → Deployments → previous production → "Promote/Instant Rollback". The Node setting can stay at 24.x (old code builds on it too).

## Handoff
**2026-12-10, Session 2.** Branch `phase-01-node-legal`, pushed for a Vercel Preview. **Not merged. Waiting for Jordan to verify the Preview.**

Scope changes Jordan made in Session 2: the `tel:` fix moved here from Phase 2. Every Zoom-required paragraph is one plain string with no inline elements. ToS carrier line = "Carriers are not liable for delayed or undelivered messages."

Files changed:
| File | Change |
|---|---|
| `app/legal/privacy-policy/page.js` | `contactEmail` → office@ (L3); `effectiveDate` → December 10, 2026 (L4); 3 verbatim constants + `metadata` (L6–16); new "SMS / Text Messaging" section after "Sharing of Information" (L86–89) |
| `app/legal/terms-of-service/page.js` | **New.** Built from the draft above with 2 deliberate deviations: the **Help** paragraph says "reply HELP to any message, email us, or call us using the contact details below" (no inline links), and the email + phone are mailto/tel links, **each on its own line** under Contact Us. The carrier line uses Jordan's wording. |
| `app/components/navigation/Footer.js` | `CopyRight`: "Privacy Policy \| Terms of Service" row (L32–36) |
| `app/contact-us/page.js` | L39 `tel:+6124309156` → `tel:+16124309156` |
| `app/components/utils/modals/RequestQuoteNow.js` | L21 `tel:+6124309156` → `tel:+16124309156` |

Verified locally:
- `npm run build` passes on system Node 26 and on Node 24 (`npx -p node@24`). `/legal/terms-of-service` is `○` static. No package changes.
- A built-HTML check (strings read from this file's code blocks, not retyped): each verbatim block appears exactly once in the visible markup and is the **sole content** of its `<p class="mb-4">`. Also checked: the ToS links to the privacy policy, the carrier line, privacy office@ + date, both homepage footer links present, and no `tel:+61` in any built page.
- `_project-notes/check-live.sh` passes against `next start` locally. It also correctly FAILs on a 404 and on a 308.
- Note: raw HTML contains each string **twice** (visible `<p>` + Next's RSC `<script>` payload). That is normal and harmless for a substring check.
- Not done: no visual browser check. Jordan eyeballs the Preview.

**Preview deploy of `4ad0101` FAILED** (Vercel commit status `failure`, deployment `dpl_G4CYq99W8xp5Hg1rvPgXkAzHMgGr`). The cause is unknown: Claude can't read the log (the Vercel CLI isn't logged in on this machine; there's no `gh`). The local build is clean on Node 24 and 26, so suspect the Vercel side (the Node setting not saved, a block on the vulnerable Next version, or env/settings). Next step: Jordan reads the build log.
**Cause found by Jordan:** the Vercel project was still on Node 20.x (the 24.x setting hadn't saved). Not a code issue; **no Next bump.** Jordan set 24.x and redeployed the Preview. Holding until Jordan reports back.

**Production (2026-12-10):** Jordan approved the Preview → fast-forwarded `master` to `c44275b` → Vercel production deploy `success`.
`check-live.sh` results:
- `https://stcroixelectricinc.com/...` and `https://saintcroixelectric.com/...` (bare domains): **308 → the `www.` host** for every path. This is a Vercel domain setting (Jordan's call; not touched). See OPEN-ITEMS.
- `https://www.stcroixelectricinc.com` and `https://www.saintcroixelectric.com`: **ALL CHECKS PASSED.** Both legal pages return 200 with no redirect and contain every verbatim string; both homepages link to both legal pages.
- The live `/contact-us` has only `tel:+16124309156` (×3: contact link, bottom bar, and a third occurrence in the page payload).

Left for Jordan: verify the Preview (build log shows Node 24.x; wording of the ToS) → say go → merge to `master` → run `bash _project-notes/check-live.sh`. If Vercel refuses the deploy because of the Next version, bump to `next@14.2.35` + `eslint-config-next@14.2.35` (DECISIONS).
