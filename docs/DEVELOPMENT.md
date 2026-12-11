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
CI source of truth: .github/workflows/verify-redesign.yml, push to feature/website-redesign-v2, read-only permissions, Ubuntu 24.04. It installs Playwright 1.56.1, axe-core 4.11.1 and Lighthouse 12.8.2 in temporary directories. Serves out on 8765 and disposable fixture export on 8766. Runs verify-design.cjs, verify-seo.cjs, verify-assets.cjs, verify-landing-fixture.cjs and verify-legal.cjs. Follow workflow for exact setup; never add fixture apps to real registry. Inspect design-screenshots artifact and asset JSON; Lighthouse reports are optional during M4–M7. No deployment in verification workflow. Report actual results and unresolved failures.

M8–M9: scripts/verify-performance.mjs is mandatory. Retain 36 uncompressed candidate reports (five per primary route per device, one per supplementary route per device), summary and 12 matched compressed diagnostic reports. Primary median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Resource budgets are advisory. Never lower thresholds without explicit owner approval.

Existing verification includes scripts/verify-cross-browser.cjs for Chromium, Firefox and WebKit, desktop/mobile viewport checks and retained screenshots. Follow [release readiness](RELEASE-READINESS.md) before requesting deployment approval.

V2 development policy: see [roadmap](ROADMAP-V2.md). Optional advisory Lighthouse audits run only with RUN_ADVISORY_LIGHTHOUSE=true and cannot block the mandatory browser and fixture checks. Resource size budgets remain advisory in M8.

M6: validate all twelve skills and brand assets; inspect actual browser artifact evidence. M5 inner-page checks are part of the mandatory suite.

M7: verify current navigation semantics, both themes across all six public routes in Chromium, Firefox and WebKit, and retain legal fixture isolation. ESLint 9 and Node 20 action runtime deprecation warnings require a separate compatibility assessment before upgrades; do not change lockfiles or action versions speculatively. Manual physical-device and Claude Code runtime checks remain outstanding. Performance remains advisory until M8.
