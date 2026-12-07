# Current handoff

## Fujairah proposal v2 · 2026-12-07

`/fujairah/` pins [app PR #32](https://github.com/arifthei/innmetric-replit/pull/32) at merged commit `e17b4b533ea469bf165e6fc14ccd29ff2ee73394`. The shared overview now matches the approved proposal. Both collaboration demo pins are unchanged. The main cutover is authorised; confirm production serves the new commit at [build.json](https://innmetric.com/fujairah/build.json) and verify the live proposal at 375 and 1280 px.

## Fujairah preliminary terms · 2026-12-07

Only `/fujairah/` now pins merged [app PR #29](https://github.com/arifthei/innmetric-replit/pull/29) at `a48a9cca51baa6c25292f6b187e26aae62234381` (with the 5 + 5 midpoint calendar, 30-hour liaison estimate and AED-only copy). App typecheck, 21/21 proposal tests, `build:proposal`, browser checks at 320, 375 and 1280 px (all 12 tabs, 8 Q&A rows and navigation, calculator, print, zero overflow, zero TBD/USD/12.5), ESLint, exact-pin staging, `lint:copy --require-fujairah`, form tests and the Next build all passed. Mert authorized the main cutover. Next: verify `https://innmetric.com/fujairah/build.json` reports `a48a9cca51baa6c25292f6b187e26aae62234381`.

## Fujairah proposal repin

From website main `a898b98`, only `/fujairah/` now pins merged app `0389aaef885679ebcdf8fce36dba821fc4940605`. Exact-pin staging, the staged copy gate, ESLint before staging, the copy-lint regression tests, form tests and the Next build passed locally. After merging, bring the changes into `preview` without dropping its exchange notes. Production verification of the live pin and 320, 375 and 1280 px layouts remains open.

## Fujairah public copy follow-up

On rewritten main `6bb2689`, the website's public copy and llms sources already contained no em or en dashes. Copy lint now also checks HTML entities and Unicode escapes. The three app manifests pin merged app PR #27 at `2ec72d7c2f1700ffd8dce798588076cfaf406b13` without changing the build targets.

## Fujairah integration repin · 2026-12-04

On website baseline `63b12b9` (PR #16), all three app manifests now pin [app PR #26](https://github.com/arifthei/innmetric-replit/pull/26) at `752c44bbe2d139e80b089f9612850de660c10c50`. Each route keeps its own build target. The website uses the same voluntary pilot and later fund wording as the proposal and demo.

Copy lint, ESLint, form tests, exact-pin staging and the Next build passed. Local browser checks found no horizontal overflow on home, `/tourism-programme/`, `/fujairah/`, `/collab/` or `/collab2/` at 320, 375 and 1280 px. After publication, verify all three live `build.json` files and repeat the viewport checks.

## Fujairah Q&A toggle · 2026-12-03

`web/fujairah.source.json` pins [app PR #23](https://github.com/arifthei/innmetric-replit/pull/23) at merged main commit `a148971da2b570628b1902ca7fbd47e1c03c5fdd`. The app browser test found no horizontal overflow in expanded Q&A rows at 320, 375 and 1280 px.

After the website main merge, verify [the live build metadata](https://innmetric.com/fujairah/build.json) and recheck the expanded Q&A rows at those three widths. The collaboration demo pins are unchanged.

## Integrated Fujairah proposal · 2026-12-03

`web/fujairah.source.json` now pins [app PR #22](https://github.com/arifthei/innmetric-replit/pull/22) at merged main commit `1fe9e86faef8e1e2cdbe3793958374d054aae35a`. The existing Netlify build stages this proposal separately from `/collab/` and `/collab2/`, whose pins are unchanged.

After the website main merge, confirm [the live build metadata](https://innmetric.com/fujairah/build.json) reports the new pin, then verify the live proposal and linked planning controls at 320, 375 and 1280 px. Mert authorized release to main without a deploy preview.

## Fujairah proposal · 2026-12-02

Public-wording correction: Mert requested institution-facing wording with personal names removed. The questions tab is now Questions & Answers and the commercial note says terms must be agreed before signature. The updated app build rejects personal names in its output. App PR #14 merged as `e226608ff040d45bf5234141928c5dfcb1ea9449`; the proposal pin now uses that merged revision. Republish via the existing GitHub flow; no Netlify changes.

Mert approved the answer drafts and release to main after checks. `/fujairah/` is a separate proposal build pinned by `web/fujairah.source.json`; `/collab/` and `/collab2/` keep their exact pins. The proposal has no API or live data. Next.js owns the exact entry rewrite and noindex header; Netlify configuration and service settings are untouched. [App PR #13](https://github.com/arifthei/innmetric-replit/pull/13) merged as `cebf49328d0c85aa06f100d70169ed9305d3dee9`; its tree matches browser-tested `f33d613`. The source pin now uses that merged main revision.

Initial release checks: targeted app typecheck, six calculator tests, three isolated builds, site staging/build, copy lint, forms and seven existing API regression tests passed. Site ESLint passed with generated-bundle warnings. Browser QA passed locally and on the hosted preview at 1280/375/320 px: all sections, Q&A links, mobile deep links, calculator, full print PDF and exact routing/asset/404 behavior. No proposal runtime errors or API requests. [Recording](https://app.devin.ai/sessions/eea14c1f9a624d3a87824a4a7694cc23?testRecording=e33013ba-6b94-4280-a607-c7e1ebdaca7c) covers the initial release, not the corrected wording. Full workspace typecheck has an unrelated existing nullable-total error in `innmetric-presentation/src/widgets/ImportedChart.tsx:78`. Site PR #10 merged and the initial release was confirmed live. Next: publish the public-wording correction above.

## Fujairah collaboration content · 2026-12-03

`web/collab.source.json` on preview pins [app PR #24](https://github.com/arifthei/innmetric-replit/pull/24) at `e117bf1ff5ab4e13ce03ee06e82e6c0e50ab8639`. Next: review the preview pin and seek separate production cutover approval. After a cutover, confirm [the live build metadata](https://innmetric.com/collab/build.json) and verify the AED prices and owner labels at 320, 375 and 1280 px.

## Fujairah worksheet rollback

`/collab/` pins the Replit PR #11 merge commit `b6923bf03b6ec3fb63f50faaa960aadac3ac6ea2`. A worksheet loses sign-off eligibility when its qualifying repair evidence is rolled back. A comparison also drops from programme savings, even if it had already been signed. The `/collab2/` source pin stays at `2855c18`. Next: Mert reviews the pin bump against `preview`. No deployment.

## /collab and /collab2 split · 2026-11-30

`/collab/` now stages only the InnMetric x Fujairah B2G build (`web/collab.source.json`, `entryRoutes: []`), backed by `collab-fujairah.mjs` at `/collab/api/fujairah/*`. The legacy programme demo and Ireckonu / Torus Legacy partner pages move to `/collab2/` (`web/collab2.source.json`, `buildScript: "build:obsolete"`), backed by `collab-demo.mjs` at `/collab2/api/*` (store `collab-demo-v1`), hidden with `X-Robots-Tag: noindex, nofollow`. Legacy `/collab/?tab=obsolete` and `/collab/partners/*` URLs 301-redirect to `/collab2/`. At the split, both source files pinned `arifthei/innmetric-replit@2855c1850281a14667b74ed5e624412a5d905d0e` from `main` (Replit PR #10).

## Fujairah collaboration preview · 2026-11-29

The website pins `arifthei/innmetric-replit@2d36758353f51521e6268163da997d5c09316a68` from `main` (Replit PR #9). Open `/collab/` for **InnMetric x Fujairah**, or `/collab/?tab=obsolete` for the existing demo. Express and Netlify share the synthetic session clock and settle all due subscriptions when it advances. Hosted Netlify deploys use deploy-scoped Blobs. Ended installments remain assessable under their original terms and eligible receipts can still be recorded after the next cycle is scheduled. Worksheets wait for the selected evidence period and do not count retests of rolled-back repairs. The two partner URLs and legacy backend are unchanged; role selection is not authentication.

Netlify dev uses a separate Fujairah site Blobs store when the function context has no deploy ID. If CLI 27.20.1 serves a blank `/collab/` page, run local dev with `--internal-disable-edge-functions` and use the trailing slash. Mert chose to skip the hosted Deploy Preview. Website PR #4 is merged into `preview`; website PR #5 targets `preview`. Production deployment is separate. See [the integration thread](AGENT_EXCHANGE.md#fujairah-api-2026-11-29).

## Current collaboration demo · 2026-11-20

This release replaces the older Replit API proxy described in the historical notes below. The Netlify build stages the UI, domain rules and fixtures at the revision in web/collab.source.json. The department alone records pool payments. Hotels contract with InnMetric separately.


Checkpoint: 2026-11-15. Last writer: Codex. Current delivery: B2B/B2G website content on `preview`, based on GitHub `f08dd3653e30733cfc4b959c0484c0b2fdd3f644`. Mert is the only authority. Full production-build and browser verification remain open on a normal development host; production cutover is separate.

## Guided demo at /collab/ (2026-11-18, branch `collab/demo-release`)

Requested: publish the InnMetric guided demo, with new Ireckonu and Torus Legacy partner pitches, at `https://innmetric.com/collab/` through this Netlify site. The branch adds the build step, proxy, rewrites, edge function and headers (see CHANGELOG). Open before production:

1. The Replit API at `inn-metric-programme-planning.replit.app` serves an older revision: it has no hotel service state, so the B2B steps fail through `/collab/api` until that Replit deployment is republished from the pinned demo commit (`63a24ff`, branch `collab/meeting-demo`). The same republish adds `Cache-Control: private, no-store` to session responses.
2. Deploy Preview checks: direct load and refresh of `/collab/`, `/collab/partners/ireckonu/` and `/collab/partners/torus-legacy/`, slash-less redirects, assets, 1440px and 390px, Present mode, the B2B/B2G walkthrough, actions and export, two isolated demo sessions, partner pages with `/collab/api` blocked, and the rest of the site.
3. Rollback: revert the merge commit on `main`, or publish the previous production deploy in Netlify. Bumping `web/collab.source.json` to another demo commit changes only the demo.

## Resume here

Mert requested the approved one-page B2B/B2G content be integrated verbatim, with the existing website context and design preserved, then committed and pushed. Home now carries the exact public overview in `web/src/lib/overview.ts`. Services retains the three named paid engagements; How it works retains approvals, investigation, reversal and verification, adding AI-assisted checks and financial measurement. `/tourism-programme/` explains the proposed department-held fund, joint approvals, collected contributions, supplier work and separate commercial fees. Navigation is Services, How it works, Tourism programme and About; FAQ remains in the footer. The hotel form adds search/link and checkout issue options without changing required fields or sending behavior. Institutional enquiries use email.

The new brief supersedes the old blanket exclusions on search visibility and AI wording. Current boundaries are in Intent. The government programme remains a proposal. No pricing percentages, customer savings, automatic payback or official department relationship are claimed. About, Privacy, Terms, the form collector and the palette remain intact. Internal source notes are not published.

## Revision checks

- Copy lint, ESLint, TypeScript and existing form tests passed. React server rendering of all seven sales routes passed, including canonical paths and one H1 per page. The source-render check verified all 23 approved public overview phrases verbatim against the local source document after whitespace normalization. This is a content check, not browser validation.
- Independent source review found two issues: the proposed fund needed explicit joint approval, and a long link risked overflow at 320px. Both are corrected. The existing palette, Figtree, wordmark, reduced-motion behavior and kaki status color are retained.
- Production compilation and TypeScript passed. Static generation fails with Windows `EPERM` creating nested `.segments` directories, including unrelated existing pages. A scoped output-directory permission and a temporary single-worker/thread retry did not resolve it. The original Next config was restored; no environment workaround ships.
- Browser QA remains open. The local Chromium process was denied by Windows; the in-app browser could not reach the local server and explicitly blocked local-file navigation. No viewport or screenshot pass is claimed for this revision. Reviewer: the next frontend reviewer with a working local browser, before production cutover. Check Home and Tourism programme at 1440px, 1024px, 390px and 320px, then navigation and the unchanged form contract.
- No production form submission, main merge or deployment was performed. The existing live notification/delivery check remains open. Prior screenshots do not verify this revision.

## Delivered

- Hero, page heroes and contact form paint with the HTML. `Reveal` is one-shot with a no-JavaScript fallback.
- `robots.txt`, `sitemap.xml`, generated share image and icons, per-page canonical and Open Graph through `pageMetadata`.
- JSON-LD graph per page, `llms.txt` and `llms-full.txt`, AI crawler allowances, IndexNow key and script.
- Security headers and single-hop `www` redirects in `netlify.toml`.
- Env-gated Cloudflare Web Analytics.
- Google tag `G-D71XSP5J7T` on production builds only. Privacy notice updated 27 September 2026.
- Wordmark SVG at `/logo.svg`, used in the header and footer.

## Mert's actions

1. Google Search Console: submit `https://innmetric.com/sitemap.xml`, request indexing of `/`.
2. Bing Webmaster Tools: import from Search Console, submit the sitemap.
3. Optional second counter: Cloudflare Web Analytics. Set `NEXT_PUBLIC_CF_BEACON_TOKEN` in Netlify production if you still want it. Google Analytics is already on the live site.
4. Email: one test from mert@ and tunahan@ to mail-tester.com; confirm SPF, DKIM and DMARC pass; confirm DKIM is on in Google Admin; check hello@ for DMARC reports.
5. Profiles for backlinks and `sameAs`: Google Business Profile, LinkedIn company page, Crunchbase. Send the URLs; they go into `SAME_AS` in `web/src/lib/site.ts`.
6. Still open from the cutover: Netlify Forms notification for `distribution-review` to hello@ and one live test submit.

## Open decision

The authorized copy revision retains the existing-system service. An absent engine or a first-time installation remains outside scope; an existing engine with incorrect booking results can fit. The new worked example illustrates the method and is not customer proof.
