# Release readiness

V2 M3 baseline: CI 48886729881 passed; median performance 85 on both pages and other Lighthouse categories 100. M4–M7 performance is advisory. M8 must restore mandatory performance gates; M9 must verify the exact release candidate independently.

## Candidate acceptance
- [ ] Full verification workflow passes on the exact candidate commit.
- [ ] Chromium, Firefox and WebKit pass desktop and mobile viewport checks; inspect both themes, keyboard navigation, links, overflow, theme persistence and accessibility.
- [ ] Inspect actual artifact digest, 36 candidate and 12 compressed Lighthouse reports, summary, asset sizes and all screenshots including four populated fixture images and 72 cross-browser images.
- [ ] M8–M9: scripts/verify-performance.mjs is mandatory. Retain 36 uncompressed candidate reports (five per primary route per device, one per supplementary route per device), summary and 12 matched compressed diagnostic reports. Primary median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Resource budgets are advisory. Never lower thresholds without explicit owner approval.
- [ ] Confirm only owner-approved products, accurate development status, support address, no fake store links, ratings, screenshots or unapproved legal content.
- [ ] Confirm fixture and draft content excluded from real export, and main unchanged.

## Content review
Company config identifies Softra Dev Studio, public support email and GitHub organization. PixelPrep is in development for Android; store links, screenshots, feature claims and legal documents remain empty until approved. Infinite Flow is owner-approved; verify final asset consistency. No app-ads.txt until verified seller line is provided. Owner should confirm branding and public support mailbox before release.

## Deployment boundary
Follow docs/DEPLOYMENT.md. Explicit owner approval required before merging, changing Pages source or deploying. Current rollback reference: V1 main bb8846e9ec1c71bb5b711ff262ba3d3357cabc12. Confirm again at release. Physical-device Safari/Chrome, local Claude skill execution, real-world performance and production HTTP/cache behavior are not certified by Linux browser CI. Perform post-release smoke tests only after approval.

See [V2 roadmap](ROADMAP-V2.md). Release requires completion of M8; advisory development runs are not release certification.



M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
