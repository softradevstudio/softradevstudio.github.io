---
name: manage-assets
description: Add or optimize approved icons, logos and screenshots.
---
# manage-assets
Read AGENTS.md and docs/APP-ONBOARDING.md first. Verify branch and authorized Git identity; no AI co-author trailers. Do not modify main or deploy without explicit owner approval.
## Procedure
Inspect src/lib/application-schema.ts and src/lib/applications.ts. Store real app assets in public/assets/apps/<slug>/, use site-relative paths and descriptive alt text. Check rights, remove sensitive metadata, compress images and avoid fake screenshots. Verify asset existence, decoding, dimensions and scripts/verify-assets.cjs report. No runtime image service.
## Completion
Follow docs/DEVELOPMENT.md and report changed files, actual test results, blockers and approval requirements. Do not claim unrun tests passed.


V3 uses docs/DESIGN-SYSTEM.md and the browser checks in docs/DEVELOPMENT.md. Preserve both Google verification files. Defer performance certification.
