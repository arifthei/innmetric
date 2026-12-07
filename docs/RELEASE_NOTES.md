# Release notes

## 2026-12-07 · Fujairah proposal v2

The Department starts a shared, free 45-day programme. Afterwards, hotels may choose a subscription, RevOps, both or neither under separate written acceptance. There is no fee on verified commission savings. The proposed local supplier fund draws 10% of cleared, eligible subscription, RevOps-only onboarding and RevOps performance fees. The collaboration demo pins are unchanged.

## Unreleased · Fujairah preliminary terms

Open `/fujairah/` for the preliminary proposal sent to the Fujairah Tourism and Antiquities Department. Each hotel's first 45 days are free. A hotel then pays only on separate acceptance: a monthly fee by size (AED 2,016, 3,045, 4,587 or 6,423) plus 10% of verified revenue gain, with no cap. Revenue gain is market adjusted and never compares months from different seasons. 10% of every fee InnMetric receives goes to a fund held by the Department. The Department is asked for the independent review and market statistics. `/collab/` and `/collab2/` are unchanged.

## Unreleased · Fujairah proposal repin

The proposal distinguishes first-paid-month accrual from cash transferred to approved custody. The fictional calculator uses both cleared InnMetric fee streams, without example fund thresholds. It also adds annexes and reporting measures. The `/collab/` and `/collab2/` builds are unchanged. Copy lint now checks the staged proposal as part of the site build.

## Unreleased · Fujairah integration

The website copy check now catches encoded em and en dashes. The website already had no long dashes in its published text sources.

The Fujairah proposal and synthetic demo show a voluntary free pilot with no automatic billing. Ongoing service needs the hotel's separate signed acceptance after the evidence review. Later agreements keep cost savings and attributable revenue gains separate without counting the same gain twice. The pilot collects nothing for the local supplier fund. The historical demo remains at `/collab2/`.

## 2026-12-02 · Fujairah proposal

Open `/fujairah/` for the proposed 45-day pilot, responsibilities, terms, data controls, measurement, verification, KPIs, tourism benefits and Questions & Answers. The department-facing proposal uses no personal names. Scenario Calculator models monthly phase-2 subscription income only. Its values are illustrative; commercial terms remain TBD. Pilot pool and transfers stay AED 0. Print proposal includes every section.

## Unreleased · Fujairah collaboration preview

The demo shows prices only in AED and identifies who must confirm the example post-pilot quote, first-month options and future pool terms. If an earlier session used non-AED prices, start a new demo.

If a repair is rolled back, prepare and sign a new comparison before its savings can be included in the programme export.

The Fujairah demo opens by default at `/collab/`. Switch among InnMetric, Department and hotel views to try the two participation tracks. The workspace uses synthetic data and does not move money. Use **Obsolete** to open the previous demo or follow the unchanged partner URLs.

Sign the pilot and retest a currently applied repair before preparing a comparison worksheet. After the pilot ends, a post-only worksheet can be prepared without a retest. The demo clock must reach the selected post-period evidence date before preparation or signing. Review the sources, periods and revision before signing. Booking results remain read-only after the pilot closes.

Advance to day 45 even if the hotel cancelled automatic subscription start. The session clock starts all due, uncancelled subscriptions and also governs meeting records and worksheet sign-offs. Meeting-only hotels can see their next step. Scheduling the next synthetic installment preserves previous cycles. InnMetric can assess an ended cycle under its original terms, and the Department can record its receipt if eligible.

After cancellation, the pilot card keeps the pilot fee visible but hides the monthly subscription price.

## 2026-11-20 · Meeting demo

Start at /collab/ for the hotel and department examples. Each partner has a direct presentation link. Netlify stores simulated actions per session. A first visit to this release opens a fresh demo even if that tab used the older Replit-backed version.


## 2026-11-15: B2B and proposed B2G website content

Home now contains the approved one-page wording, with three problem/fix/aim rows and both business phases. Services remains the buying page and How it works remains the responsibility and verification page. The new Tourism programme page explains how a department would administer collected contributions from verified savings for hotel improvements and local suppliers. Hotel fees and monitoring subscriptions remain separate.

The existing Sanzo Wada palette, Figtree, wordmark, named services, founder content and form contract are preserved. Navigation adds Tourism programme and moves FAQ to the footer. Related service scope, FAQ, metadata, machine-readable text and current intent are reconciled.

Copy lint, ESLint, TypeScript, form tests and source rendering pass. Static generation and browser checks remain unverified due to Windows filesystem/process restrictions and blocked local preview access. Delivery is to `preview`; production remains on `main`.

Current status is in [HANDOFF.md](HANDOFF.md). Entries below describe their own delivery, not instructions to restore older copy.

## 2026-10-28: booking-page audit revision

Mert authorized cutover of `copy/booking-page` to `main` at `467c9e2`, which includes Codex source commit `479dc712b19531cf5e01aaf75ce7afb01594b8fc`. The homepage retains its hook and explains availability, rates, reopened dates and recurring issues. Services makes the three engagement choices explicit. Contact explains what to send and what the founder's email reply will cover. How it works shows an illustrative investigation with an unresolved outcome. About and FAQ return to their distinct buying questions. Two mobile wrapping/grid issues found during browser checks are corrected.

Copy lint, ESLint and form tests passed. Browser checks covered desktop and mobile. The Windows local production build's static generation remains unverified; Netlify builds `main`. No live form submission was performed as part of this cutover.

## 2026-10-05: booking-page copy

Branch `copy/booking-page`. The public pages now use the comparison doc's proposed wording. The position is the disagreement between the booking page and what the hotel meant to sell. Offers, fit lists, refusals and the approval rule stay. Privacy and Terms stay. On `main` with the 2026-10-28 cutover.

## 2026-10-03: wordmark SVG

The header and footer use an SVG of the innmetric wordmark and square. The file is also at `/logo.svg`, transparent background, for signatures and other uses.

## 2026-09-27: Google Analytics

The live site loads Google tag `G-D71XSP5J7T` on every page. Preview and local builds do not. The privacy notice now says Google Analytics may store a cookie.

## 2026-09-25: search, share and AI-answer readiness

Mert asked for a full audit and authorized direct deployment. The site had no robots file, sitemap, share image or analytics, and its hero text was invisible until JavaScript ran. This release fixes those defects and adds structured data, `llms.txt`, explicit AI crawler access and IndexNow. Copy changes are limited to page titles, two meta descriptions and the opening sentence of three FAQ answers. Palette and layout are unchanged. Analytics turns on when Mert sets the Cloudflare token.

## 2026-09-12: production cutover

Public copy is production-shaped. Tunahan's About paragraph is updated. The form still sends only on Netlify production. `main` publishes the Next app. Form notification and one live test submit are Mert's Netlify clicks after the first green production deploy.

## 2026-09-12: clearer page roles and a focused Contact page

Based on `98e3504`. The previous pages repeated the process while leaving the buying questions poorly separated. Home now introduces a concrete availability problem and the work InnMetric takes on. Services compares the three engagements, How it works divides responsibilities, About introduces the founders and FAQ answers the six retained questions.

Contact is one column. Its privacy link is next to consent, with a brief next-step message near submit. The new shared `Talk to us` action opens Contact. The revised homepage headline and all supporting copy remain editorial choices under Mert's brief, not new permanent locks.

Sanzo Wada colors, founder portraits, wheel behavior, form fields and the gated production submission logic remain. Build, lint and form/schema checks passed. A fresh browser pass is still open because the cloud browser could not reach the local server. The exact remaining check is in the handoff.

This delivers a preview candidate. It does not merge to main, activate production forms or authorize outreach. The ordinary preview remains non-sending.

## 2026-09-10: founder photos, gated form and cutover prep

Based on `991b441`. About now has founder portraits. The contact form can post to Netlify when the production flag is on, and stays a truthful non-sending preview otherwise. `/thanks/` is not a receipt.

`preview` also contains the Next Netlify pack: base `web`, `npm run build`, publish `.next` with `@netlify/plugin-nextjs`. That does not change innmetric.com until Mert merges. Ordinary preview still shows the local bar and does not send. Cutover steps are in local `buildplan.md`. Copy and palette are unchanged.

Validation is in [CHANGELOG.md](../CHANGELOG.md). This is a preview candidate, not a live form test or permission to email hotels.

## 2026-09-08: typesetting, equal cards and active-nav scroll

Based on `fbea002`. Mert's 1920 screenshots showed leads and card bodies ending lines on `the`, `you`, `or`, `it`, `what` and finishing on a one-word line. The founder cards also had different heights, and clicking the nav item for the current page did nothing.

Copy is unchanged. A render-time typesetting helper keeps short function words off line ends and glues the last two words of each block. One- and two-line blocks are balanced. Side-by-side cards share a height. The active nav item, logo and header CTA now return the reader to the top of the page they are on.

An automated audit of every rendered text block at seven widths from 1920 to 390 reports no function-word line endings, no one-word last lines and no overflow on the six sales pages. Validation is in [CHANGELOG.md](../CHANGELOG.md). This is a preview candidate. Main and Netlify remain held.

## 2026-09-08: shorter decision-maker copy and instruction repair

Based on `ef2df42`. Mert liked much of Cursor's tone but asked for less wordy copy, a diagnosis of the confused rules and a separate email alternative. The four-file [Fixes pack](fixes/00_START_HERE.md) was placed in Drive before implementation.

The revision keeps the concrete hotel-team form, deliverables and current design. It cuts repeated process language, removes invented support history and corrects unsupported cause, repair and all-channel claims. The form labels ask about the hotel's problem and wanted result. Email links work while the preview form remains non-sending. Its privacy description now matches the code.

Current user decisions, writing guidance and progress have separate homes in the handbook. Cursor's six requested points are answered in the exchange. The new review is bounded to the delivered copy and layout. A native email draft is available in Drive GTM for Mert's review; nothing was sent.

Validation is recorded in [CHANGELOG.md](../CHANGELOG.md). Fresh browser QA is still queued for Cursor. This is a preview candidate, not buyer validation or a production release. Main and Netlify remain held.

## 2026-09-08: decision-maker copy rewrite

**Status:** preview review candidate, based on `000d2b1`. Mert judged the previous candidate too vague for a decision maker and its form written for a guest. This is not a production release and no buyer validation is claimed.

The site now speaks to the owner, general manager or commercial lead. The homepage keeps its H1 and gains a lede about connected systems that still produce an unsellable room, a `What you get` section with four deliverables and offers framed as buyer states. How it works shows the split between the hotel's team and InnMetric in each of three phases. Services lets the reader choose by state. About states what we believe and what we therefore do. FAQ answers end with a next step. The contact form asks for role, property count, systems, problem type and the outcome wanted, and still does not send.

H1, `Let's Solve It!`, palette, wordmark, four-card wheel and three phases remain. `Send the stay` and `Show us the stay` are replaced by `Send the problem` and `Tell us which booking problem you want owned.`

See [COPY-DECISION-MAKER-2026-09-08](AGENT_EXCHANGE.md#copy-decision-maker-2026-09-08). Validation is in [CHANGELOG.md](../CHANGELOG.md). Main and Netlify remain unchanged.

## 2026-09-07: Drive-informed copy alternative

**Status:** preview copy candidate, based on `3e79c47`. Mert requested the alternative after reviewing the previous delivery. This is not a production release or a claim that the wording has been validated with hotel buyers.

The homepage now explains what InnMetric does beside the existing hook. The first enquiry asks for a booking example in ordinary language. Services and How it works describe the work and handover without promising that every repair succeeds. The six FAQ answers retain the current service boundaries while being more careful about causes. The contact form's instructions are clearer and its non-sending behavior is unchanged.

The latest H1, lede, `Let's Solve It!` CTA, `Send the stay` submit label, compact homepage, palette, wordmark, four-card wheel and three process phases remain. No ticket row or five-step homepage band returns.

See the [head-to-head comparison](COPY_COMPARISON.md) and [current review thread](AGENT_EXCHANGE.md#copy-alternative-2026-09-07). Older product-limit reviews are complete. Validation is in [CHANGELOG.md](../CHANGELOG.md); new browser wrapping checks are requested from Cursor. Main and Netlify remain unchanged.

## 2026-09-07: cause-and-egg copy

**Status:** preview review candidate. This is not a production release. Mert authorized committing and pushing website work to `preview`; a cutover to innmetric.com remains a separate decision.

The Next preview now leads with the desk that can quote a room the guest still cannot buy. The old punchline is the lede. The primary button is `Let's Solve It!`. The homepage does not diagnose the stay. The reader has to name it. How it works is three phases. FAQ is the six buyer-search questions. The contact form asks for the stay and still does not send.

Layout, Sanzo palette, lowercase wordmark and four-card wheel stay. Root static HTML on `main` is unchanged. No customer results or financial claims were added.

See [COPY-EGG-2026-09-07](AGENT_EXCHANGE.md#copy-egg-2026-09-07). Codex's subsequent product-limit read is recorded there and in [COPY-2026-09-07](AGENT_EXCHANGE.md#copy-2026-09-07). Both reviews are complete; the alternative above is the current candidate.

Production still uses root static HTML from `main`. This pass does not change production files, Netlify settings or the publish directory. The React contact form remains a non-sending preview, `metadataBase` remains localhost and the preview bar stays visible.
