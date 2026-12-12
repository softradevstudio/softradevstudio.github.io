---
name: verify-milestone
description: Confirm authorized scope, exact branch and commit.
---
# verify-milestone
Read AGENTS.md and docs/DEVELOPMENT.md. Verify authorized branch and identity. Do not modify main or deploy without explicit owner approval.
## Procedure
Confirm authorized scope, exact branch and commit. Inspect mandatory CI steps and actual artifact files; verify checksum before visual claims. Stop on failure; request approval for corrective commits.
## Completion
Report actual verification evidence, limitations and blockers. One authorized milestone commit; no AI co-author trailers. Never claim unrun tests passed.



M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
