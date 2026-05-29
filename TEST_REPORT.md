# Test Report

Last updated: 2026-05-29

## Results

| Area | Result |
| --- | --- |
| Unit/regression tests | Pass: `npm test` ran 7 tests covering schedule windows, glass quiet hours, slider offsets, language normalization, and placeholder regression. |
| Dependency audit | Pass: `npm audit --audit-level=moderate` found 0 vulnerabilities. |
| HTML validation | Pass: `npx --yes html-validate index.html`. |
| Whitespace/diff validation | Pass: `git diff --check`. |
| Placeholder/secret scan | Pass for runtime app files and release docs. Test files intentionally contain forbidden placeholder strings as regression fixtures. |
| Local static server | Pass: `python3 -m http.server 4173` served `http://127.0.0.1:4173/`. |
| Browser console | Pass: desktop and mobile scripted Playwright runs reported 0 warnings/errors. |
| Accessibility automation | Pass: axe-core reported 0 violations on desktop `1440x1000` and mobile `390x920`. |
| Responsive/visual review | Pass: desktop and mobile screenshots reviewed at `/tmp/xabia-waste-desktop.png` and `/tmp/xabia-waste-mobile.png`. |
| Core interaction | Pass: slider changed preview to `+11h`; Spanish language switching updated the heading and visible copy; 5 waste categories rendered. |
| Human user testing | Blocked: no human test panel available. |
| Official municipal confirmation of schedule windows | Blocked: first-party source for all exact time-window rules was not found during audit. |

## Browser Verification Summary

The scripted browser flow was:

`http://127.0.0.1:4173/` -> page load -> slider adjustment -> Spanish language switch -> axe scan -> screenshot capture.

Both tested viewports returned the title `Xabia Waste Checker - Bin Disposal Times for Xabia/Javea`, rendered 5 waste items, had no relevant console output, and had no axe violations.
