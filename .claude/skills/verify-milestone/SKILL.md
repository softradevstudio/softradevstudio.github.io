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

M8–M9: scripts/verify-performance.mjs is mandatory. Retain 36 uncompressed candidate reports (five per primary route per device, one per supplementary route per device), summary and 12 matched compressed diagnostic reports. Primary median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Resource budgets are advisory. Never lower thresholds without explicit owner approval.
