# Source Register

Last updated: 2026-05-29

## Official / Primary Sources

| Claim area | Source | Use in site | Status |
| --- | --- | --- | --- |
| Xabia municipal waste collection service, container context, Punts Verds, waste service ownership | Ajuntament de Xabia: `https://www.ajxabia.com/ver/1284/recogida-de-residuos.html` | Source link and general recycling guidance | Official municipal source |
| Xabia Ecoparc service | Ajuntament de Xabia: `https://www.ajxabia.com/ver/1282/ecoparc.html` | Bulky/Ecoparc guidance link | Official municipal source |
| SEO title, snippets, canonical, hreflang, and structured data approach | Google Search Central: `https://developers.google.com/search/docs` | Metadata simplified; fake aggregate rating removed | Official platform guidance |
| Structured data quality | Google Search Central structured data policies: `https://developers.google.com/search/docs/appearance/structured-data/sd-policies` | Removed unverifiable rating/review fields | Official platform guidance |
| CSP and browser security headers | MDN CSP docs: `https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP` | `.htaccess` CSP narrowed to local assets after removing third-party scripts | Official platform documentation |
| Accessibility baseline | W3C WCAG 2.2: `https://www.w3.org/TR/WCAG22/` | Semantic landmarks, keyboard-visible controls, contrast, reduced-motion handling | Official standard |
| PWA install/service-worker behavior | web.dev PWA install docs: `https://web.dev/learn/pwa/installation`; MDN Service Worker API: `https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API` | Manifest and service worker retained, cache version updated | Official/primary platform documentation |

## Schedule Rules

| Rule | Current implementation | Evidence status |
| --- | --- | --- |
| Summer household waste window | May 1-Sep 30, 21:00-24:00 | Sourced to a published local schedule report: `https://www.javea.com/en/xabia-actualiza-los-horarios-para-tirar-la-basura-y-advierte-habra-sanciones/`. Not first-party municipal in this audit; requires owner/current municipal confirmation. |
| Winter household waste window | Oct 1-Apr 30, 19:00-24:00 | Same as above; requires owner/current municipal confirmation. |
| Glass quiet hours | Blocked 23:00-08:00 | Same as above; requires owner/current municipal confirmation. |
| Recycling availability | Marked allowed, with signage verification | General recycling/container context backed by municipal waste collection page. Exact container-specific availability still depends on local signage. |
| Bulky items | Marked "Check first" and routed to Ecoparc/municipal guidance | Backed by official Ecoparc source. |

## Removed or Rewritten Claims

| Removed / changed claim | Reason |
| --- | --- |
| "Aggregate rating 4.8 from 127 ratings" structured data | No evidence in repo or official source; likely violates structured-data quality expectations if invented. |
| Google Analytics placeholder `G-XXXXXXXXXX` | Placeholder tracking ID produced noise and implied analytics that were not configured. |
| AdSense ad slots `YOUR_AD_SLOT_*` | Placeholder ad slots are not production-ready. |
| Amazon product ASINs, prices, and image URLs | Dummy commercial claims/products could mislead users. |
| Strong statements about avoiding fines, advanced systems, EU targets, population, and official status | Not all were verified from primary sources during this audit. Copy now frames the app as an independent checker and points to source verification. |

## Owner Confirmation Needed

- Confirm current 2026 waste-disposal time windows with Ajuntament de Xabia or current municipal notices.
- Confirm whether ads, analytics, or affiliate monetization should be reintroduced with real IDs, privacy disclosure, consent posture, and tested slots.
- Commission human review for Spanish, Valencian, German, French, and Dutch copy before treating translations as final civic communications.
