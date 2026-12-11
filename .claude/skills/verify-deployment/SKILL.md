---
name: verify-deployment
description: Verify a release candidate and prepare an approval-gated deployment.
---
# verify-deployment
Read AGENTS.md and docs/DEPLOYMENT.md first. Verify branch and authorized Git identity; no AI co-author trailers. Do not modify main or deploy without explicit owner approval.
## Procedure
Inspect .github/workflows/verify-redesign.yml and docs/DEVELOPMENT.md. Run documentation, schema, legal, lint, typecheck, build and browser checks. Inspect CI artifact and all ten Lighthouse reports and lighthouse-summary.json; require median performance >=80 per page and every other category >=90 on every run. Verify main unchanged and report exact commit/run. Never merge, change Pages settings or deploy without explicit owner approval.
## Completion
Follow docs/DEVELOPMENT.md and report changed files, actual test results, blockers and approval requirements. Do not claim unrun tests passed.

Lighthouse gate: scripts/verify-lighthouse.mjs checks five sequential audits per page, median performance >=80 and every accessibility, SEO and best-practices score >=90. Retain all ten raw reports and summary; no cherry-picking or unapproved threshold reductions.
