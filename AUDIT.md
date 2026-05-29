# Production Audit

Last updated: 2026-05-29

## Product Read

Xabia Waste is a lightweight public utility for residents and visitors who need a fast answer to "can I put this waste out now?" The strongest product direction is an immediate checker with clear caveats and source links, not a content-heavy SEO page or ad-heavy affiliate page.

## Key Findings Addressed

- Removed placeholder analytics, ad slots, fake affiliate products, dummy ASINs, and unverifiable product prices.
- Removed unverifiable aggregate rating structured data and unsupported "official/local business" framing.
- Rebuilt the UI around the core checker first, with source status visible in the first viewport.
- Split schedule rules from UI code so the rule engine can be unit tested.
- Added source register, test report, release notes, and a small package/test setup.
- Tightened CSP/security headers in `.htaccess` after removing third-party scripts.
- Improved semantic landmarks, language controls, labels, focus states, reduced-motion behavior, and responsive layout.
- Updated manifest, sitemap, and service-worker cache list for the current file structure.

## Architecture Decision

The repo remains a zero-build static site. A framework migration would add maintenance and dependency burden without clear value for this small utility. The modernization instead uses native ES modules:

- `src/schedule-rules.js`: schedule data and pure functions.
- `src/translations.js`: UI dictionaries.
- `app.js`: DOM rendering and interaction wiring.
- `index.html`: semantic document shell and metadata.

## Remaining Risks

- The exact disposal windows are not fully verified from a first-party municipal page in this audit. They remain source-linked to a local published schedule report and should be confirmed by the owner or municipality.
- Human translation review was not available.
- Real production hosting headers depend on the configured host. `.htaccess` only applies on Apache-compatible hosting.
- Analytics, ads, and affiliate monetization were removed because real configuration/privacy posture was unavailable.
