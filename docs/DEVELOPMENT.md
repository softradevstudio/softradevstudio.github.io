# Development
Use Node 22, npm ci, Python 3 for static preview. npm run dev for development; npm run generate:registry after app changes. Run:
```sh
node scripts/verify-docs.mjs
node --experimental-strip-types scripts/verify-applications.mjs
node --experimental-strip-types scripts/verify-legal-document.mjs
npm run typecheck
npm run lint
npm run build
git diff --exit-code -- src/content/apps/registry.generated.ts
```
Commit intentional generated registry changes before the clean-diff check. npm audit --audit-level=high. npm run format rewrites src; avoid unrelated churn.


Existing verification includes scripts/verify-cross-browser.cjs for Chromium, Firefox and WebKit, desktop/mobile viewport checks and retained screenshots. Follow [release readiness](RELEASE-READINESS.md) before requesting deployment approval.


M6: validate all twelve skills and brand assets; inspect actual browser artifact evidence. M5 inner-page checks are part of the mandatory suite.

M7: verify current navigation semantics, both themes across all six public routes in Chromium, Firefox and WebKit, and retain legal fixture isolation. ESLint 9 and Node 20 action runtime deprecation warnings require a separate compatibility assessment before upgrades; do not change lockfiles or action versions speculatively. Manual physical-device and Claude Code runtime checks remain outstanding. Performance remains advisory until M8.


M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
