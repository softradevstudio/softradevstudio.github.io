---
name: verify-deployment
description: Verify a release candidate and prepare an approval-gated deployment.
---
# verify-deployment
Read AGENTS.md and docs/DEPLOYMENT.md first. Verify branch and authorized Git identity; no AI co-author trailers. Do not modify main or deploy without explicit owner approval.
## Procedure
Inspect .github/workflows/verify-redesign.yml and docs/DEVELOPMENT.md. Run documentation, schema, legal, lint, typecheck, build and browser checks. Inspect CI artifact and both Lighthouse reports; require >=90 each category. Verify main unchanged and report exact commit/run. Never merge, change Pages settings or deploy without explicit owner approval.
## Completion
Follow docs/DEVELOPMENT.md and report changed files, actual test results, blockers and approval requirements. Do not claim unrun tests passed.
