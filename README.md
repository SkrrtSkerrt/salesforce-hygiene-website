# SF Hygiene

Static informational website for a planned opt-in Salesforce Org Hygiene pilot.

Live site: https://skrrtskerrt.github.io/salesforce-hygiene-website/

## Current boundary

- The application section is inert. It cannot submit, store, transmit, or process information.
- The website does not connect to Salesforce.
- Do not provide credentials, org identifiers, metadata, screenshots, reports, files, customer names, customer evidence, or confidential information.
- The embedded sample is wholly fictional and hand-authored. It is not scanner output or a customer result.
- No analytics, advertising, database, login, Salesforce integration, report upload, or third-party runtime assets are used.
- The assessment is not a security audit or compliance certification.

Project questions may be opened through repository issues. Do not include sensitive or customer information. Use GitHub private vulnerability reporting for security concerns.

## Local verification

Requires Node.js 22 and npm 10.

```bash
npm ci
npm run verify
GITHUB_PAGES=true npm run build
npm run test:security
```

The GitHub Pages workflow verifies the source, builds with the repository base path, browser-tests that exact artifact, scans it, and deploys only after those checks pass.

## Rollback

- Every deployment is tied to a commit on `main` and retained in GitHub Actions deployment history.
- To restore a known-good release, revert the faulty commit on `main`, rerun `npm run verify`, push the revert, and verify the new Pages deployment.
- To unpublish immediately, disable GitHub Pages in repository settings. Re-enable the GitHub Actions source only after a clean release candidate passes verification.
- The initial public commit is tagged `v1.0.0` after the first live deployment succeeds.

## Publication surface

The production artifact contains only:

- the home page;
- a controlled 404 page;
- local CSS and favicon assets;
- `robots.txt`;
- `sitemap.xml`.

The private assessment engine, operational evidence, internal planning records, Salesforce data, and customer material are not part of this repository.

## License

No open-source license is granted. All rights reserved. See `LICENSE.md`.

## Trademark notice

Salesforce is a trademark of Salesforce, Inc. This independent project is not affiliated with, sponsored by, or endorsed by Salesforce or Salesforce, Inc.
