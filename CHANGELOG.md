# Changelog

## 2026-12-07 · Fujairah proposal v2

Repinned only `/fujairah/` to merged [app PR #32](https://github.com/arifthei/innmetric-replit/pull/32). The proposal uses a shared 45-day pilot, optional paid services, six pilot and seven post-pilot measures, and an AED scenario calculator. The website overview now matches the approved proposal terms, including the proposed fund's eligible receipts and custody.

## 2026-12-07 · Fujairah preliminary terms

Repinned only `/fujairah/` to merged [app PR #29](https://github.com/arifthei/innmetric-replit/pull/29) at `a48a9cca51baa6c25292f6b187e26aae62234381`. The proposal now carries the preliminary terms agreed by Tunahan and Mert on 2026-12-06: 45 free days per hotel, monthly fees from AED 2,016 to AED 6,423 including a new plan for more than 300 rooms, 10% of verified revenue gain with no cap, a same-season baseline rule, a fund of 10% of InnMetric's fees held by the Department, concrete targets for all nine KPIs, a 5 + 5 midpoint wave calendar inside a 9 to 10 month programme and a 30-hour Department liaison estimate. Savings measures, USD mentions, 12.5-hour estimates and all TBD markers are removed. The home and tourism programme fund copy in `web/src/lib/overview.ts` now matches.

## Unreleased · Fujairah proposal repin

Repinned only `/fujairah/` to [app PR #28](https://github.com/arifthei/innmetric-replit/pull/28). The site build now stages all pinned apps before copy lint and requires lint coverage of the staged Fujairah HTML, JavaScript and CSS.

## Unreleased · Fujairah integration

Copy lint now rejects em and en dashes written as HTML entities or Unicode escapes. Repinned `/fujairah/`, `/collab/` and `/collab2/` to merged app PR #27 for the public copy correction.

Repinned `/fujairah/`, `/collab/` and `/collab2/` to [app PR #26](https://github.com/arifthei/innmetric-replit/pull/26). The proposal, demo and website describe a voluntary fee-free pilot, separate acceptance after evidence review and a supplier fund only in a separately approved phase. The archive keeps its own build and partner routes.

## 2026-12-03 · Fujairah Q&A

Repinned `/fujairah/` to [app PR #23](https://github.com/arifthei/innmetric-replit/pull/23), which keeps the open question toggle inside its row. The `/collab/` and `/collab2/` pins are unchanged.

## 2026-12-03 · Fujairah proposal

Repinned `/fujairah/` to the integrated proposal from [app PR #22](https://github.com/arifthei/innmetric-replit/pull/22). Timeline and Scenario Calculator use the same adjustable pilot inputs. The proposal clarifies staffing assumptions, evidence and commercial terms, keeps later services outside the pilot and contains no scores or self-assessment. The `/collab/` and `/collab2/` pins are unchanged.

## 2026-12-02 · Fujairah proposal

Removed personal names from the department-facing proposal. The questions tab is now Questions & Answers; outstanding commercial terms remain subject to agreement before signature.

Added a separately pinned `/fujairah/` proposal with twelve English sections, a clearly illustrative AED scenario calculator and a printable full proposal. Existing `/collab/` and `/collab2/` pins and APIs are unchanged. Publication uses the existing GitHub build with a Next.js entry rewrite; no Netlify settings or configuration were changed.

## Unreleased · Fujairah collaboration preview

Repinned `/collab/` to [app PR #24](https://github.com/arifthei/innmetric-replit/pull/24). Prices in the synthetic demo use AED. The post-pilot quote, introductory offer and future pool terms are examples tagged with their decision owners. Saved sessions with legacy non-AED prices ask visitors to start a new demo. The `/collab2/` and `/fujairah/` pins are unchanged.

Updated the `/collab/` source pin so rolled-back repair evidence can no longer be signed off or counted in programme savings, including on previously reconciled worksheets. The obsolete build pin is unchanged.

Pinned the integrated Fujairah demo. The main `/collab/` tab uses the isolated synthetic session API for Department introductions, pilot closeout, measurement and scoped exports. The **Obsolete** tab keeps the existing demo and its backend accessible; partner URLs are unchanged.

Repair approval and worksheet decisions now show their review inputs. Booking history stays available after conversion, and changing a future pool cycle's basis preserves its dates.

The Fujairah demo uses one session clock across Express and Netlify. Advancing it starts every due, uncancelled subscription. Meeting follow-up, pilot consent copy and editable synthetic pool terms are available in their scoped views. An active installment is retained when the next cycle is scheduled, whether or not it has been assessed.

The pilot card no longer shows a monthly subscription price after cancellation.

Pinned Replit main at `2d36758353f51521e6268163da997d5c09316a68` (PR #9). InnMetric can assess an ended installment under its original terms after the next cycle is scheduled, and the Department can record its eligible simulated receipt. Worksheet preparation and signing wait for the selected post-period evidence; retests of rolled-back repairs no longer qualify.

Local Netlify dev uses a separate Fujairah Blobs store when no deploy ID is present. Hosted deploys keep their deploy-scoped store.

## 2026-11-20 · Collaboration demo

Shortened the hotel, tourism and partner pitches. Netlify now builds the hotel case and its API from the same source revision.


## 2026-11-17: guided demo at /collab/

Built on `main` at `7bff60f`, on branch `collab/demo-release`, released through a pull request after a Netlify Deploy Preview check. Site pages are unchanged; only `/collab/` is added.

- `web/scripts/stage-collab.mjs` builds the InnMetric guided demo from `arifthei/innmetric-replit` at the commit pinned in `web/collab.source.json` (`63a24ff`, branch `collab/meeting-demo`: the four meeting journeys) with base `/collab/`, and stages it into `web/public/collab/` before `next build`. The output is gitignored.
- `netlify.toml`: the build command runs the stage step; `/collab/api/*` is proxied to the Replit API; three narrow 200 rewrites serve `/collab/` and the two partner routes; a small edge function redirects the slash-less forms to the canonical slash URLs; `/collab/*` gets `X-Robots-Tag: noindex, nofollow` and hashed assets are cached as immutable. Existing site routes and the site's own `/api/*` are unchanged.
- The demo adds a Partner Framework group with Ireckonu and Torus Legacy proposal pages, each with a Present mode and no dependency on the programme API.

Validation: in a Linux x64 container the full Netlify build command passed (copy lint, pinned clone, frozen install, demo build, `next build`), and ESLint passed on the new files. Against a local host mirroring these rules with the pinned API, the demo's browser journeys and API integration test passed through `/collab/api`. Netlify Deploy Preview checks remain open: see HANDOFF.

## 2026-11-15: hotel services and proposed tourism programme

Requested by Mert, based on `f08dd3653e30733cfc4b959c0484c0b2fdd3f644`, delivered on `preview`.

- Added the approved one-page copy verbatim to Home as responsive search, booking and pricing rows, with hotel services and the proposed department-held fund.
- Retained the three service offers, existing systems, approval/reversal rules, repeat checks, unresolved findings and fit. Aligned Services, How it works, FAQ and machine-readable text with direct search/link work, AI-assisted checks and monitoring subscriptions.
- Added `/tourism-programme/`, institutional email contact and navigation. FAQ moved to the footer. The programme explains joint approvals, collected contributions, separate budgets/fees and confirmed local provider work.
- Updated metadata, share-image wording, sitemap and two hotel enquiry problem options. The form's required fields, sending gate, privacy terms, founders and Sanzo Wada tokens remain unchanged.

Validation: copy lint, ESLint, TypeScript, existing form tests and seven-route React source rendering passed. All 23 approved public overview phrases were checked against the source. Production compilation passed, but Windows denied nested static-export directory creation. Browser verification is open because local Chromium and preview access were blocked. No main merge or deployment is claimed; see HANDOFF for the exact limits.

A commit on `preview` is not automatically live. innmetric.com follows `main`.

## Unreleased

### Booking-page audit revision, 2026-10-28

Requested by Mert on `copy/booking-page`. Source commit `479dc712b19531cf5e01aaf75ce7afb01594b8fc`, based on `ae53de494d65cc6668d43596074a7ac58e10ed09`. Mert authorized cutover; `main` is `467c9e2`.

- Restored the concrete service explanation and descriptive metadata. Retained the H1 and added the four business cases as static prose.
- Clarified service selection, audit/repair boundaries and the limited scope of scheduled checks. Retained offer names, bodies and fit criteria.
- Explained the enquiry reply, made channel/date context explicitly optional and aligned the confirmation copy. Required fields and sending behavior are unchanged.
- Replaced the small sample slip with an illustrative investigation covering intent, observation, matched conditions, uncertainty, next checks, conditional repair and an open result. No customer outcome is claimed.
- Restored distinct About/FAQ page purposes and preserved the FAQ's careful cause language. Updated the LLM process summary to match.
- Browser checks found and corrected narrow founder paragraph wrapping and the verification section's mobile grid overflow. Palette and carousel removal are preserved.

Validation: copy lint, ESLint, existing form tests and diff whitespace checks passed. Browser checks on the source commit above covered the six sales routes at 1440px and 390px and About at 1920px, with the repaired layouts rechecked. Production build compilation and type checking passed; static generation remains blocked by Windows `EPERM` creating generated `.segments` directories, including in a fresh output directory with one worker. Temporary build configuration changes were restored. Full build success and live form delivery are not claimed.

### Booking-page copy, 2026-10-05

On branch `copy/booking-page`, from the comparison doc. Proposed wording is on the live pages. Blocks marked "Same words" were left as they were. Privacy and Terms were not edited. Shipped to `main` with the 2026-10-28 cutover.

- Footer stays logo, Privacy, Terms, Contact and hello@. No English-language sentence. The `/tr` redirects are removed. Nav and `Talk to us` stay.
- Home: eyebrow, lede, refusals, "What you leave with", the three-ways heading, the fit heading, the close and the search title and description. The H1, deliverable items, offer sentences and fit lists stay. The share image still uses the H1. The problem carousel is removed.
- Services: title, lede, search text, "Bookability is the job" and the close. The three offers and the boundary bodies stay.
- How it works: lede, search text, phase 01 hotel line and phase 02 label plus InnMetric line. Phase 03, the booking-result paragraph and the close stay. `llms-full.txt` uses the same phase sentences.
- About: lede, both bios, search text and the close. Titles, roles and portraits stay.
- FAQ: title, lede, search text, the first two answers and the close. Questions 3 to 6 stay word for word.
- Contact: title, lede, search text and the example placeholder. Fields, choices, consent and "Send enquiry" stay.
- Copy lint rejects a comma before "and" or "or", so those commas were dropped and the words kept.
- `web/public/logo.svg` keeps the header outlines, adds the asagi glow and an intrinsic size so the whole word and square stay in frame.

Checks: `lint:copy` passed. ESLint passed. Browser on local Next: `/`, `/services/`, `/how-it-works/`, `/about/`, `/faq/` and `/contact/` at 390px, plus `/` and `/how-it-works/` at 1440px. No horizontal overflow. Footer line and the contact placeholder were visible. The homepage carousel was removed after that check.

### Wordmark SVG, 2026-10-03

- Added `web/public/logo.svg`: the innmetric wordmark and asagi square on a transparent background, drawn from Figtree Bold with the same tight spacing and slanted t as the header.
- Header and footer now use that SVG. The word takes the surrounding text color, so it stays ink on the page and paper in the footer. The square stays `#2F8A84`.

### Google Analytics on production, 2026-09-27

- The Google tag `G-D71XSP5J7T` loads from the site layout on every page, only when Netlify builds with `CONTEXT=production`. Local and deploy-preview builds do not send visits.
- The privacy notice says Google Analytics may store a cookie and receive the pages viewed. Effective date is 27 September 2026.

### Audit fixes: crawlability, visible hero, schema, AEO and GEO, 2026-09-25

- The hero, page heroes and the contact form no longer ship at `opacity:0`. `Reveal` is one-shot (it disconnects after the first intersection instead of fading out on scroll-away), and a `<noscript>` style shows every `.reveal` without JavaScript.
- Added `app/robots.ts` (all crawlers plus named AI search and training crawlers allowed; `/__forms.html` disallowed) and `app/sitemap.ts` (eight indexable routes, `/thanks/` excluded and still `noindex`).
- Added a generated 1200x630 share image (`app/opengraph-image.tsx`), a 512 PNG icon and a 180 Apple icon. New `pageMetadata` helper in `web/src/lib/site.ts` sets canonical, Open Graph and Twitter tags with the image on every page. Previously each page's `openGraph` replaced the layout's images.
- JSON-LD: site-wide `Organization`/`ProfessionalService` and `WebSite`; `Service` per offer on Services; `FAQPage` on FAQ; `Person` and `AboutPage` on About; `ContactPage` on Contact; `BreadcrumbList` on inner pages. No ratings, reviews, prices or `areaServed` (Intent: no public GCC hook). Founder names stay on About only.
- `/llms.txt` and `/llms-full.txt` route handlers built from shared `lib/faq.ts` and `lib/services.ts`, which the FAQ, Services and Home pages now import. FAQ answers open with a direct sentence (three answers changed).
- Titles now 48 to 56 characters; home and How it works descriptions trimmed under 160.
- Security headers moved to `next.config.ts` `headers()` (X-Frame-Options, Referrer-Policy, HSTS with subdomains, Permissions-Policy, COOP) and `X-Powered-By` removed. The live check showed `netlify.toml` headers never reached Next responses. `llms*.txt` carry `X-Robots-Tag: noindex`. `netlify.toml` adds `www` to apex 301s; Netlify's own HTTPS upgrade still runs first for `http://www`.
- Cloudflare Web Analytics beacon and its privacy paragraph render only when `NEXT_PUBLIC_CF_BEACON_TOKEN` is set.
- IndexNow key file and `npm run indexnow` (submits the live sitemap URLs).
- Validation: Next build (19 static routes), ESLint, form unit tests and `lint:copy` (10 HTML, 35 web/src) passed. Local `next start` checks: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/opengraph-image/`, `/icon/`, `/apple-icon/` and the key file return 200. Every indexable page emits canonical, `og:image` and the expected schema types; no hero is inside `.reveal`. Browser: home at 1440, contact at 390 (hero and form visible at first paint), FAQ scroll down and up leaves `.reveal` at opacity 1.

### Production cutover, 2026-09-12

- Removed locally binding public copy: preview bar, localhost `metadataBase`, preview privacy wording and "does not send" form chrome. Public pages read as production. The collector still requires `CONTEXT=production` and `INNMETRIC_FORMS_ENABLED=true`.
- Gated submits no longer show a fake receipt. They stay on the form and use the existing send-failure line with `hello@innmetric.com`.
- Replaced Tunahan's About body with Mert's paragraph, lint-safe (no Oxford comma, no "helping").
- Rewrote `deploy.ps1` and `npm run deploy` to `netlify deploy --prod --build` so they cannot republish the static root with `--dir .`.
- Mert authorized merge of `preview` into `main`. Do not merge PR #1. Form notifications and one live test submit remain Netlify dashboard work.
- Validation: `lint:copy` passed (10 HTML, 23 web/src). ESLint passed. Form unit tests passed, including the gated `setError` path. Default Next build: detector absent. Enabled build (`CONTEXT=production`, `INNMETRIC_FORMS_ENABLED=true`): detector matches the template. Final default build removed the leftover detector.

### Page purpose and Contact revision, 2026-09-12

- Refreshed `preview` from GitHub at `98e35041b391c9a8c9a59c890375d773c76a8c75`, including Cursor's founder portraits, production form gate and Netlify cutover preparation. Applied a corrected version of Mert's attached build revision plan in six page chunks.
- Home now opens with a recognizable availability mismatch and one explanation of the service. The deliverables lead with what the hotel team can learn or follow up. Services offers direct section links and separates an audit's findings from repair work. How it works removes repeated phase summaries. About puts the sourced founder bios first, removing the five-row process manifesto. FAQ retains six questions with scoped answers. Metadata follows each page's purpose.
- The primary action is `Talk to us`, shared from `web/src/lib/copy.ts`. Mert explicitly permitted H1/CTA judgment. The copy lint retains the header's contact destination check without freezing an editable phrase. Page-specific closing invitations use the shared CTA component.
- Contact uses one centered column with existing field pairs at desktop widths. Privacy sits with consent, data guidance sits beside the outcome field and the reply expectation sits by submit. Field labels use sentence case. Added name/email/organization autocomplete. Required fields, optional website/systems, detector schema, submission handler and both receipt states are preserved.
- Updated agent rules, Intent, Writing, contradictions, both READMEs and historical-pack entry points. The source adaptations and plan corrections are recorded in the handbook and exchange. No new general copy-review loop.
- Validation: copy lint, ESLint, form tests and default/enabled Next builds passed, including TypeScript and 12 generated static pages. Enabled built-HTML checks passed across nine routes for headings, the shared action and production canonical URLs; form field names matched the detector. Protected-source checks confirmed the form handler, release gate, Netlify configuration, typesetting helper, wheel and illustrative record were unchanged. Every palette variable matched the baseline. Final disabled-build checks and the remaining visual-review status are in HANDOFF.
- Browser limitation: the available cloud browser could not open the local app (`ERR_BLOCKED_BY_CLIENT`). GitHub returned no commit statuses or check runs exposing a branch-preview URL for the baseline. No fresh visual or interactive browser pass is claimed. Cursor has one bounded rendering/form check, not a new editorial rewrite. No main merge, production deployment or outreach.

### Founder photos, gated form and cutover prep, 2026-09-10

- About founder cards now show processed 640×800 portraits (`tunahan`/`mert` WebP 28–39 KB, JPEG 55–65 KB) above the name. `alt` is name, Co-founder and role. `object-position: center 18%`. Portraits sit at 160×200 beside the name and bio so the card has no empty strip. Cards stay equal at 1920 and stack at 390. No faces on the homepage. The 2 MB source PNGs stay gitignored.
- Form gate is `CONTEXT === "production"` and `INNMETRIC_FORMS_ENABLED === "true"`. Ordinary preview still does not send. `prebuild` copies `detector.html.template` to gitignored `web/public/__forms.html` only when the gate is on and deletes it otherwise. `ReviewForm` uses named form `distribution-review`, `postEnquiry` with `getAll("systems")` joined, a 20s abort, Sending…, no double submit, inline thanks when enabled, and the existing non-sent receipt when disabled. `/thanks/` does not confirm receipt.
- Production contact/privacy wording, preview bar and `metadataBase https://innmetric.com` sit behind the same flag. `netlify.toml` on this branch is the Next pack: base `web`, `npm --prefix .. run lint:copy && npm run build`, publish `.next`, `@netlify/plugin-nextjs`. `.netlifyignore` no longer excludes `web`.
- Validation: `lint:copy` passed (10 HTML, 22 web/src). ESLint passed. Form unit tests covered prepare-forms leftover deletion and mocked `postEnquiry` (2xx, 500, network, abort, in-flight guard). Default build: detector absent, no `data-netlify` in `.next`. Enabled build: detector matches the template field names. Second default build removed the leftover file. Browser: About 1920/390, homepage has no founder images, disabled contact submit stays on `/contact/` with no `fetch`. No production deploy. No merge to `main`.

### Typesetting, equal cards and active-nav scroll, 2026-09-08

- Mert's screenshots at 1920 showed lines ending on `in the`, `you`, `or`, `it`, `what` and paragraphs finishing on one or two words. The frame caps at 1320px and leads at 46ch, so the same wraps appeared at every desktop width. Wording is unchanged.
- New `web/src/lib/typeset.ts` `t()` glues the space after short function words and the last two words of a string with non-breaking spaces at render time. Chains stop after three glued spaces; the widow tail is capped at 28 characters for body and 18 for H1 so nothing overflows at 390. Applied to every reader-facing heading, lede, body, list item and form receipt across the six sales pages, the wheel cards and the CTA band. Source strings stay plain ASCII for `lint:copy`.
- CSS: `text-wrap: balance` on one- and two-line blocks (ledes, section leads, wheel bodies, row states, pairs, checklist and not-list items, side-card steps, phase summaries, form note). Longer paragraphs keep `pretty`, because balancing three lines left a short middle line on the hero hook. Side-by-side card rows stretch to equal height, so the two founder cards and the two fit cards share one bottom edge.
- Header: clicking the nav item, logo or `Let's Solve It!` for the page already on screen scrolls to the top instead of doing nothing. Same URL, `aria-current` kept, mobile menu closes. Smoothness and reduced motion follow the existing `scroll-behavior` on `html`.
- Proofread: `Prioritised` on Services aligned to the Oxford `-ize` used elsewhere (`organized`). No other spelling, punctuation or double-space defects found.
- Validation: `lint:copy` passed (10 HTML, 20 web/src files), ESLint passed, `next build` compiled with TypeScript and generated 12 static pages. Browser audit on the dev server walked every rendered text block on `/`, `/how-it-works/`, `/services/`, `/about/`, `/faq/` and `/contact/` at 1920, 1536, 1440, 1280, 1024, 768 and 390: zero lines ending on a listed function word, zero one-word last lines, zero block or document overflow (42 page/width combinations). Wheel cards checked separately at 1920. Founder cards measured 648x248 each with the same top at 1920. Nav test: on `/faq/` scrolled to 534 at desktop and 900 in the mobile menu, clicking FAQ returned to 0 with the URL unchanged. No production deploy. No Netlify change.

### Shorter decision-maker copy and instruction repair, 2026-09-08

- Reviewed `ef2df42`, including Cursor's rewrite and latest founder-card fix, against the attached guideline, current Drive sources and both humanizer repositories.
- Published the four-file Fixes pack in Drive before implementing its Git mirror. The report names actual writing failures, unsupported claims, stale instructions and the limits of the references.
- Shortened the six sales pages and wheel bodies. Kept the concrete deliverables, team responsibilities, approved H1/CTA, offer names and six FAQ questions. Removed invented vendor history, known-cause/success promises, all-channel scope and formula repetition.
- Preserved the decision-maker fields and requiredness. Clarified optional website/systems, the problem/outcome prompt, working email links and non-sending state. Updated the preview privacy field and processing descriptions to match the code.
- Consolidated current rules into AGENTS, Intent and Writing, shortened the current handoff and replaced stacked contradictions with a resolved-conflict table. Answered Cursor's six questions and opened one bounded review thread. README and historical comparison point to the current repair.
- Created and read back a separate native email alternative in Drive GTM. No emails sent and no hotel-specific data added to Git.
- Validation: copy lint passed (10 HTML, 19 web source files), ESLint passed and Next build/TypeScript passed with 12 static pages. Rendered HTML checks passed on seven routes for metadata, links, the current H1/CTA, process, FAQ, form contract and privacy. Form control attributes and submit handler match the baseline. Protected source comparison, local Markdown links and `git diff --check` passed. Six sales-page source texts fell from 2,195 to 1,655 words, excluding metadata and shared components. Fresh browser QA remains open for Cursor. CSS, palette, founder biographies, root static files, form wiring and deployment settings remain unchanged.

### Card and title wrap CSS, 2026-09-08

- Founder cards were capped at 20ch for titles and 42ch for body, so Co-founder broke across lines and a dead strip sat on the right of each card. Titles now fill the card. Name and role sit on two lines. Headings do not hyphenate.
- Homepage offer titles and services state lines fill their columns. Services title column is 340px so the three offer names stay on one line at 1440. Belief pairs use a wider first column.
- Copy unchanged. Palette unchanged. Browser: About, Home, Services, How it works and FAQ at 1440, founders also at 390. No overflow. **Not bookable** stays kaki. `lint:copy` passed.

### Decision-maker copy rewrite, 2026-09-08

- Mert judged the Codex candidate too vague for a hotel decision maker and its form written for a guest. He authorized a rewrite of copy, layout and CSS with the palette unchanged and answered three scoping questions: keep H1 and `Let's Solve It!`, replace the lede and the guest-flavored form and band lines, rebuild the form for decision makers, name deliverables without durations or vendor names.
- New public lines on the Next app: lede `Your systems say the room is on sale. Somewhere between the PMS and the booking page, it stopped being one.`, form submit `Send the problem`, band `Tell us which booking problem you want owned.` H1 and button unchanged.
- Homepage gained a `What you get` section with four deliverables. Offers are framed as buyer states. Fit and wheel bodies rewritten. How it works shows a Your team and an InnMetric block in each of three renamed phases. Services opens each offer with its buyer state and rewords the boundaries. About uses We believe X, so we do Y. FAQ answers end with a next step.
- Contact form fields: name, work email, role (required), number of properties, hotel or group name, website, systems in use, the problem (required), what should be true when it is fixed, consent. Side card adds What happens next. Still non-sending. No fake thanks.
- CSS: checkbox chip fieldset, phase who-blocks on a subgrid, services row state line, side-card steps, wheel caption clearance, role and property count side by side. Sanzo Wada palette unchanged. **Not bookable** stays kaki.
- Intent, contradictions, handoff and the exchange updated. COPY-ALTERNATIVE-2026-09-07 closed as superseded. COPY-DECISION-MAKER-2026-09-08 opened for Codex.
- Validation: `npm run lint:copy` passed (10 HTML files, 19 web/src files). From `web/`, `eslint src` passed and `next build` compiled with TypeScript and generated all 12 static pages. Browser checks at 1440 and 390 on `/`, `/how-it-works/`, `/services/`, `/about/`, `/faq/` and `/contact/` are recorded in the exchange. No production deploy. No Netlify change.

### Preview alignment CSS, 2026-09-07

- Cursor reviewed Codex `835afa4`. Copy was left as the current proposal. Mert authorized CSS-only alignment work.
- How-it-works process grid is three columns, not five. Optional Role spans the contact form. Homepage H1 wraps on two lines. Offer-row index, title and link share a top edge. Fit cards no longer stretch to a 210px minimum.
- Browser: `/`, `/how-it-works/` and `/contact/` at 1440 and 390. No overflow. **Not bookable** stays kaki. No production deploy.

### Drive-informed copy alternative, 2026-09-07

- Refreshed after the usage interruption to `3e79c47df763a38053efe2b8a3db09454b9771fb`. Read all five documents in Copy Ideas, including Psychology and the updated Email & webcopy guidelines. The earlier interrupted attempt had made no alternative commit.
- Added `docs/COPY_COMPARISON.md` with a head-to-head comparison, source decisions and the completed product-limit review requested by Cursor. The current Git H1, lede, CTA and compact layout take precedence over the older Drive suggestions.
- Replaced the hero's refusal to diagnose with a short explanation of InnMetric's role and handover. Made the first enquiry concrete, clarified the form placeholder and kept the non-sending form explicit.
- Removed the implied guarantee that approved stays become bookable and tightened unsupported diagnostic and recurrence claims. Kept the three process phases, six FAQ questions, service exclusions, short form and all current public-line locks.
- Updated the agent guidance, Intent, contradictions, handoff and release notes. Closed the older product-limit review threads and opened COPY-ALTERNATIVE-2026-09-07 for Cursor and the email/branding agent to respond in Git.
- Validation: `node scripts/lint-copy.mjs` passed on 10 HTML files and 19 web source files. From `web/`, `node node_modules/eslint/bin/eslint.js` and `node node_modules/next/dist/bin/next build` passed, including TypeScript and static page generation.
- An AST comparison of all 9 changed TSX files confirmed changes only to prose, metadata descriptions/titles and the form placeholder. Markup, routes, classes, form logic and field requirements were unchanged. Built HTML checks passed for the 6 edited pages, current public lines, 4 wheel titles, 3 process phases, 6 FAQ questions and non-sending form notice. Local documentation links and `git diff --check` passed. Root static HTML, styling, shared chrome, illustrative slip, dependencies and deployment files were unchanged.
- Fresh browser QA remains queued for Cursor. The available supervised preview forwards Vite-style flags that the existing Next dev command rejects. Its supported recovery does not provide a compatible Next path; no app migration or temporary runtime rewrite was made. Earlier Cursor browser checks apply to `3e79c47`, not this wording. No production deploy or change to Netlify configuration.

### Cause-and-egg copy pass, 2026-09-07

- Mert approved a concise preview copy pass: hotel as hero, one cause, homepage stops before the diagnosis, contact form as the egg.
- New public lines on the Next app: H1 `The desk can quote the room. The guest still cannot buy it.`, lede `A successful push is not a sellable room.`, button `Let's Solve It!`, form submit `Send the stay`. Root static HTML still uses the production CTA.
- Homepage lost the ticket row and five-verb band. Wheel titles stayed. Offer names stayed with one-clause bodies. Fit delayed the approver until a live change.
- `/how-it-works/` is three phases plus the kaki slip. FAQ keeps the six search questions and drops the operational pile. Contact required fields are name, work email, hotel or website and what to look at. The form still does not send. No fake thanks.
- Intent, contradictions, exchange and handoff record the six handbook overrides. Branding Drive remains a suggestion, not a paste.
- Validation and browser checks are recorded in `docs/AGENT_EXCHANGE.md`. No production deploy.

### Search answers and Humanizer supporting copy, 2026-09-07

- Cursor reviewed Codex `e0dd115` at desktop ~1440 and narrow 390 with reduced motion. Locked H1, lede and CTA held. The four-card wheel, stacked fallback, illustrative slip and non-sending contact form behaved as specified.
- Mert then asked for a further copy pass: Humanizer-style supporting copy and public answers to six buyer-search questions. The homepage strategy, layout, palette and wordmark were not restarted.
- FAQ now answers empty booking-engine availability, a different Booking.com rate, channel-manager setup, rate-plan simplification, outsourced revenue management and OTA listing management in InnMetric's particular way. Fit and services lists decline RMS takeover, listing management and a first-time channel-manager install. A public rate difference is not treated as a fault until the stay is matched.
- Validation: `npm run lint:copy` passed on 10 HTML files and 19 web source files. `npm --prefix web run lint` passed. Browser checks are recorded in `docs/AGENT_EXCHANGE.md`. No production deploy.

### Shared agent review and final copy refinements, 2026-09-07

- Recovered the reattached `innmetric-copy-pass.patch`. It matched the saved patch and was already applied. GitHub `preview` was still at `e575a122e201930c7c7da64da16a34881d52df7c`; `main` was still at `1e21e26b9fc39bea5504c79e393186fd5b85b1f7`.
- Mert explicitly authorized committing and pushing this copy pass and the repository feedback loop to `preview`. The earlier wait for commit approval is resolved for this task.
- Added `docs/AGENT_EXCHANGE.md` with Codex's critique, a bounded Cursor review and a reply protocol. Linked it from root and web agent instructions and READMEs. Added a small always-applied Cursor project rule. No background agent service or automatic wake-up is claimed.
- Updated the Intent, contradiction log and branch map so the older anger persona and restriction on routine handoff updates cannot override the latest brief. The earlier Drive copy was not edited. Added preview release notes and refreshed the current handoff.
- Simplified Home/About search and sharing descriptions and replaced About's future-tools sentence with a description of direct founder involvement. No layout, style, interaction or deployment configuration changed.
- Validation on 2026-09-07: `node scripts/lint-copy.mjs` from the root passed on 10 HTML files and 19 web source files. From `web/`, `node node_modules/eslint/bin/eslint.js` and `node node_modules/next/dist/bin/next build` passed, including TypeScript and static page generation. These run the existing package scripts directly through Node.
- Source comparison confirmed that all 8 changed TSX files differ only in prose and description strings. JSX structure, links, classes and behavior are unchanged. Built HTML checks passed on all 6 edited pages, including the locked hero, CTA, four problems, illustrative status, non-sending form notice and revised descriptions. Local documentation links and agent entry points passed. `git diff --check` passed; the 14 checked design, form, root page and configuration files were unchanged.
- Browser QA remains outstanding and assigned to Cursor in `COPY-2026-09-07`. No visual pass is claimed. The Next.js dev command still rejects the browser preview runner's Vite-style flags; no runtime change was added for that limitation.

### Natural copy pass, 2026-09-06

- Prepared on `preview` from `e575a122e201930c7c7da64da16a34881d52df7c`. Recovered and included in the authorized 2026-09-07 delivery above.
- Rewrote the homepage, problem-card bodies, services, how-it-works, about, FAQ and contact introduction in a more natural hotel-operator voice. Kept the locked H1, lede, CTA and four wheel titles.
- Replaced theatrical warnings and repeated defensive slogans with concrete explanations of the review, approval and booking checks. Removed the promise that scheduled rechecks prevent recurrence.
- Clarified the illustrative record caption and added reusable copy-review guidance to `AGENTS.md`, informed by the Humanizer checklist.
- Kept preview's layout, palette, wordmark, motion and parked form/metadata behavior. No root static page or deployment setting changed. No production release is included.
- Validation: copy lint passed on 10 root HTML files and 19 web source files; Next.js build, TypeScript and ESLint passed. Source comparison confirmed that changes in the 8 TSX files are limited to visible prose. Built HTML checks passed on the 6 edited pages, including the locked hero lines, CTA, four problem titles and illustrative status caption.
- Browser QA remains outstanding. The supervised Sites preview runner passes Vite CLI flags that this Next.js dev command rejects. No compatibility change was added for a copy task. Check desktop and narrow views in Cursor before treating this as a visually verified candidate.

### Hero wheel and shared intent, 2026-09-06

- Added `docs/INTENT.md` as the human-in-the-loop brief. Same text goes to Drive and to the Codex branch once.
- Added Codex `docs/CONTRADICTIONS.md`. No NOTICE on every later preview commit.
- Homepage hero uses a four-card problem wheel. Control-record tabs left the homepage.
- Wordmark is lowercase innmetric with an asagi square. Public GCC copy removed. Locked H1 and CTA kept.

### Sanzo Wada preview pass, 2026-09-06

- Set GitHub as the canonical remote in agent docs. Cursor Origin is not the source of truth.
- Recorded the three GitHub branches in `docs/BRANCHES.md` and this handoff.
- Left a notice on `codex/coordination-and-design-brief` and on [PR #1](https://github.com/arifthei/innmetric/pull/1). That PR stays unmerged.
- Restyled the Next.js app in `web/` with kinari paper, sumi ink and asagi turquoise. Removed the rust-orange dark band.
- Kept **Not bookable** off brand turquoise.
- Rewrote the homepage fit block into a self-qualifier. Kept the locked H1 and primary CTA.
- Did not change root static HTML. Did not deploy.

## Baselines

| Commit | Meaning |
| --- | --- |
| [`1e21e26`](https://github.com/arifthei/innmetric/commit/1e21e26b9fc39bea5504c79e393186fd5b85b1f7) | `main` static site at last review |
| [`94978cc`](https://github.com/arifthei/innmetric/commit/94978cc09e0e8dd5a9265e7765dd20b92d6471f1) | `preview` before this palette and copy pass |
| [`294bcbd`](https://github.com/arifthei/innmetric/commit/294bcbd728dec58c37acd53641bb379c736274ca) | Codex documentation package |
