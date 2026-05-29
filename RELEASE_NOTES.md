# Release Notes

## 2026 Production Modernization

- Rebuilt the static checker UI with a cleaner civic utility layout, responsive panels, accessible status cards, and source-first messaging.
- Replaced the monolithic legacy script with ES modules for schedule rules, translations, and DOM behavior.
- Removed placeholder Google Analytics, AdSense, Amazon Associates products, fake ratings, and unverifiable marketing claims.
- Added source validation documentation and clearer owner-confirmation requirements for schedule rules.
- Added Node unit tests for schedule logic and placeholder regression checks.
- Updated PWA manifest, service worker cache version, sitemap dates, metadata, structured data, and Apache security headers.

## Rollback Notes

This release is static and can be rolled back by reverting the commit. If the service worker has cached an older version in browsers, bump `CACHE_NAME` in `service-worker.js` on the next release.
