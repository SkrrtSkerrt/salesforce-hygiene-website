# SF Hygiene 5.6 SOL review handoff

Date: 2026-08-20 15:28 BST
Repository: current repository root
Live site: https://skrrtskerrt.github.io/salesforce-hygiene-website/

## Mission status

A full read-only review of the live site, source, tests, build output, CTA structure, sample-report density, punctuation, responsive layout, and public-data boundaries is complete.

No tracked source files were changed. No commit, push, deployment, Salesforce access, customer-data access, or outreach was performed.

Repository baseline at review:

- Branch: `main`
- HEAD: `02d64ad` - `chore: replace em dashes with hyphens`
- `HEAD`, `origin/main`, and `origin/HEAD` matched.
- Tracked source was clean.
- This handoff file was untracked and caused the aggregate verification command to fail before it was rewritten.

## Current hard boundaries

Keep these intact:

- Informational release only.
- Opt-in only.
- No cold outreach.
- No Salesforce connection from the public website.
- No Salesforce credentials, org identifiers, metadata, screenshots, reports, files, customer names, customer evidence, or confidential information accepted through the website.
- No analytics, advertising, login, database, webhook, hosted dashboard, iframe, client script, or third-party runtime asset.
- The application preview remains inert and has no submission endpoint.
- The embedded sample remains fictional, hand-authored, and explicitly not scanner output or a customer result.
- Any later technical activity, evidence handling, access, retention, deletion, delivery, or external processor use requires a separate exact gate.

The public GitHub issue template is an active controlled non-data fit-check path. It uses required structured dropdowns and a boundary acknowledgement. This distinction must be stated precisely: the static website collects nothing, while GitHub hosts the public non-data fit-check.

## Review result

No critical functional defect, live data exposure, current third-party runtime request, or broken layout was found.

The live page currently has:

- no forms;
- no scripts;
- no iframes;
- no console or JavaScript errors;
- no horizontal overflow at the reviewed responsive widths;
- 15 disabled preview controls;
- no enabled file input, free-text area, or submission control;
- clean rendering without clipping, overlap, or malformed sections.

The red rectangles visible during one browser review pass were inspection annotations, not live-site styling.

## Findings

### Medium - primary CTA is below the initial viewport

The hero headline is too large relative to the available viewport.

Observed geometry:

- At `1440x900`, the primary CTA begins at approximately `y=877` and extends below the viewport.
- At `390x844`, the primary CTA begins at approximately `y=937`.
- The desktop H1 is approximately `507px` tall.

Relevant source:

- `src/components/WebsitePage.astro:34-57`
- `src/styles/global.css:225-228`

Planned direction: reduce hero type size or width consumption, tighten hero spacing, and keep the working primary CTA visible above the fold.

### Medium - CTA terminology is inconsistent

The header CTA says `Apply`, but it opens a public GitHub fit-check issue. The same navigation also contains `Application preview`, which leads to a disabled intake mockup titled `No submission endpoint exists.`

Relevant source:

- `src/data/site.ts:4-8`
- `src/layouts/BaseLayout.astro:49-53`
- `src/components/WebsitePage.astro:292-374`

Planned direction: use one explicit action label for the live path, with a GitHub or public-issue cue. Do not imply that the inert preview can accept an application.

### Medium - the no-intake language needs a precise distinction

The static website collects nothing, but it links to an enabled GitHub issue form with required structured responses. The footer says the site does not collect applications, while the header labels the external path `Apply`.

Relevant source:

- `.github/ISSUE_TEMPLATE/pilot-fit-check.yml:15-73`
- `src/layouts/BaseLayout.astro:69-72`
- `src/components/WebsitePage.astro:229-242`

Planned direction: state that the website has no submission endpoint and performs no collection, while GitHub hosts the controlled public non-data fit-check.

### Medium - sample report remains too dense

Observed size:

- Approximately `1,327px` tall at desktop width.
- Approximately `3,282px` tall at `390px` width.

Fictional provenance is repeated in the section introduction, sample banner, finding evidence lines, limitations list, and closing disclosure.

Relevant source:

- `src/components/WebsitePage.astro:87-169`
- `src/data/site.ts:128-173`

Planned direction: retain one prominent fictional-data banner and one compact limitations block. Remove repetitive provenance wording from each finding where the surrounding section already establishes it.

### Medium - mobile page length is excessive

Observed full-page height at `390px` width: approximately `15,631px`.

The inert application preview alone is approximately `2,768px` tall. The summary metrics collapse to four full-width rows below `860px`, although two columns can fit at common mobile and tablet widths.

Relevant source:

- `src/styles/global.css:300-331`
- `src/styles/global.css:512-519`

Planned direction: separate the summary-card breakpoint from the general card and form breakpoints. Keep summary metrics in two columns where space permits.

### Medium - the inert preview ends in a dead end

The final and largest conversion-oriented section ends with a disabled button and does not repeat the active non-data fit-check CTA.

Relevant source:

- `src/components/WebsitePage.astro:292-374`

Planned direction: shorten or collapse the preview and place the real non-data GitHub fit-check CTA after it with explicit external-path wording.

### Medium - aggregate verification was blocked by the handoff capsule

Before this rewrite, `npm test` failed during Prettier checking because this handoff was not formatted. The public-data scanner also rejected the absolute machine path recorded in the old handoff.

The old status claim that the working tree was clean was incomplete because this file was untracked.

Planned direction: keep this capsule formatted and free of machine-specific home paths. Decide later whether to keep it untracked, move it outside the repository, add an intentional documentation location, or commit it through an explicitly authorized documentation change.

### Medium - public-data scanner has verified gaps

The scanner currently accepts these unsafe fixture shapes:

- external URLs inside CSS `url(...)`;
- an external stylesheet when `href` appears before `rel`;
- external `srcset` assets;
- an enabled form without an `action`.

Relevant source:

- `scripts/scan-public-data.mjs:80-92`
- `tests/security.spec.mjs:95-110`

The current build does not contain these surfaces. This is a hardening gap for future regressions, not evidence of a current live exposure.

Planned direction: expand scanner rules and add explicit regression fixtures for each bypass. Extend third-party request checks beyond the home page to the 404 surface.

### Low - blanket hyphen substitution reduced readability

Awkward examples include:

- `assessment - Salesforce Org Hygiene assessment - intended`
- `Sunrise Cloud - sandbox review`
- output-state labels using ` - not a finding`
- required and optional labels using ` - required` or ` - optional`

Relevant source:

- `src/components/WebsitePage.astro:39`
- `src/components/WebsitePage.astro:107`
- `src/components/WebsitePage.astro:193-194`
- `src/components/WebsitePage.astro:322`

Planned direction: use colons, parentheses, or middle dots according to context. Reserve hyphens for compounds and en dashes for ranges.

### Low - hero lede is a fragment

Current structure repeats `assessment` and lacks a clean finite main verb.

Planned copy direction:

> The planned Salesforce Org Hygiene assessment is a fixed-scope, read-only sandbox review that produces an evidence-linked offline report.

### Low - defensive copy overwhelms the value proposition

Terms such as `planned`, `bounded`, `fixed-scope`, `read-only`, `fictional`, `separate`, and `governed` recur across nearly every section.

Planned direction: keep every boundary enforceable and visible, but centralize repeated language so each section can communicate a distinct purpose.

## Verification evidence

The aggregate `npm test` command failed before completion because of the old untracked handoff formatting.

The underlying stages were then run independently:

- Astro check and build: passed with 0 errors, 0 warnings, and 0 hints.
- Scanner unit tests: 5 of 5 passed.
- Playwright E2E tests: 12 of 12 passed.
- Accessibility tests: 3 of 3 passed.
- Responsive overflow checks passed at `360x800`, `390x844`, `768x1024`, `1280x800`, and `1440x900`.
- The final public-data scan failed only because the old handoff contained a machine-specific absolute path.

After this rewrite, rerun the full aggregate command before claiming a clean verification state.

## Recommended continuation plan

Execute one rollback-friendly slice at a time.

### Slice 1 - restore a clean verification baseline

1. Run Prettier checking against this rewritten handoff.
2. Run `npm test`.
3. Confirm the public-data scan accepts the capsule.
4. Record the exact git state, including whether this capsule remains untracked.
5. Do not change production source in this slice unless verification reveals a tracked-source failure.

### Slice 2 - hero and CTA clarity

1. Shorten and repair the hero lede.
2. Reduce hero headline dominance enough to expose the CTA earlier.
3. Replace ambiguous `Apply` wording with an explicit non-data fit-check action.
4. Preserve one primary CTA and one secondary sample CTA.
5. Add or update tests that lock the exact CTA count, labels, and destinations.
6. Verify desktop and mobile geometry.

### Slice 3 - intake-boundary precision

1. Reconcile website collection language with the active GitHub issue-template path.
2. State clearly that the static site has no submission endpoint.
3. State clearly that GitHub hosts the controlled public non-data fit-check.
4. Keep the issue template free of textareas, uploads, credentials, Salesforce identifiers, customer data, and technical authorization.
5. Add a test that parses the issue template and locks its controlled field inventory and boundary acknowledgement.

### Slice 4 - sample-report compression

1. Keep one prominent fictional-sample banner.
2. Keep one concise limitations block.
3. Remove repeated provenance sentences from individual findings where safe.
4. Preserve the distinctions between findings, manual-review records, and Not Assessed records.
5. Verify that no wording implies real scanner output, complete coverage, customer results, a security audit, or certification.

### Slice 5 - mobile density and inert-preview exit

1. Separate summary-card breakpoints from general card-grid and field-grid breakpoints.
2. Keep compact summary metrics in two columns where practical.
3. Shorten or progressively disclose the inert preview.
4. Add the real fit-check CTA after the preview.
5. Recheck page height, touch targets, overflow, accessibility, and CTA visibility at all existing viewport gates.

### Slice 6 - scanner hardening

1. Reject external URLs in CSS `url(...)`.
2. Reject external assets regardless of HTML attribute order.
3. Reject external `srcset` and similar asset-bearing attributes.
4. Reject enabled forms and enabled intake controls in built output.
5. Add regression fixtures for every verified bypass.
6. Extend live request-origin checks to the 404 page.
7. Run the complete verification suite.

## Required closeout before any release

Before a release claim:

1. Run `npm test` successfully as one aggregate command.
2. Build with the GitHub Pages base path.
3. Run browser and accessibility tests against that exact artifact.
4. Run the final public-data scan.
5. Confirm no scripts, iframes, forms, third-party runtime requests, source maps, unexpected routes, or customer/Salesforce indicators exist.
6. Review the live desktop and mobile page manually.
7. Confirm the tracked working tree state and report untracked files separately.
8. Do not commit, push, or deploy without explicit authorization.

## Resume point

Recommended next action: complete Slice 1 only, then stop at the clean verification gate before changing production copy or layout.
