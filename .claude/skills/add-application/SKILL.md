---
name: add-application
description: Register or update an application in the validated registry.
---
# add-application
Read AGENTS.md and docs/APP-ONBOARDING.md first. Verify branch and authorized Git identity; no AI co-author trailers. Do not modify main or deploy without explicit owner approval.
## Procedure
Inspect src/content/apps/pixelprep/config.ts and src/lib/application-schema.ts. Confirm real name, slug, status, platforms, support and unique SEO. Create config and real assets only. Leave unknown arrays and stores empty. Run npm run generate:registry; include generated registry. Check homepage featured selection, directory and landing route. Run application schema tests and full CI.
## Completion
Follow docs/DEVELOPMENT.md and report changed files, actual test results, blockers and approval requirements. Do not claim unrun tests passed.
