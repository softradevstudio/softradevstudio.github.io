# Release readiness

V2 M3 baseline: CI 48886729881 passed; median performance 85 on both pages and other Lighthouse categories 100. M4–M7 performance is advisory. M8 must restore mandatory performance gates; M9 must verify the exact release candidate independently.

## Candidate acceptance
- [ ] Full verification workflow passes on the exact candidate commit.
- [ ] Chromium, Firefox and WebKit pass desktop and mobile viewport checks; inspect both themes, keyboard navigation, links, overflow, theme persistence and accessibility.
- [ ] Inspect actual artifact digest, ten Lighthouse reports, summary, asset sizes and all screenshots including four populated fixture images and 24 cross-browser images.
- [ ] Median performance >=80 per page; every other Lighthouse category >=90; target performance 90+ without blocking on aspirational scores.
- [ ] Confirm only owner-approved products, accurate development status, support address, no fake store links, ratings, screenshots or unapproved legal content.
- [ ] Confirm fixture and draft content excluded from real export, and main unchanged.

## Content review
Company config identifies Softra Dev Studio, public support email and GitHub organization. PixelPrep is in development for Android; store links, screenshots, feature claims and legal documents remain empty until approved. Infinite Flow is owner-approved; verify final asset consistency. No app-ads.txt until verified seller line is provided. Owner should confirm branding and public support mailbox before release.

## Deployment boundary
Follow docs/DEPLOYMENT.md. Explicit owner approval required before merging, changing Pages source or deploying. Current rollback reference: V1 main bb8846e9ec1c71bb5b711ff262ba3d3357cabc12. Confirm again at release. Physical-device Safari/Chrome, local Claude skill execution, real-world performance and production HTTP/cache behavior are not certified by Linux browser CI. Perform post-release smoke tests only after approval.

See [V2 roadmap](ROADMAP-V2.md). Release requires completion of M8; advisory development runs are not release certification.
