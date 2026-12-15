---
name: manage-legal
description: Prepare or update owner-approved application legal documents.
---
# manage-legal
Read AGENTS.md and docs/LEGAL-CONTENT.md first. Verify branch and authorized Git identity; no AI co-author trailers. Do not modify main or deploy without explicit owner approval.
## Procedure
Inspect src/lib/legal-document.ts and src/lib/legal.ts. Confirm actual app practices and owner-approved text. Never commit confidential drafts to public Git. Use exact frontmatter and basename references; do not set approved true without explicit review. Run legal unit tests and isolated browser fixture; verify both routes, directory, sitemap and draft exclusion.
## Completion
Follow docs/DEVELOPMENT.md and report changed files, actual test results, blockers and approval requirements. Do not claim unrun tests passed.


V3 uses docs/DESIGN-SYSTEM.md and the browser checks in docs/DEVELOPMENT.md. Preserve both Google verification files. Defer performance certification.
