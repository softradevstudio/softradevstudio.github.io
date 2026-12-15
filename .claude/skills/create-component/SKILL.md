---
name: create-component
description: Create reusable responsive components using the existing design system.
---
# create-component
Read AGENTS.md and docs/DESIGN-SYSTEM.md first. Verify branch and authorized Git identity; no AI co-author trailers. Do not modify main or deploy without explicit owner approval.
## Procedure
Inspect src/components/ui/primitives.tsx and src/styles/tokens.css. Reuse primitives, semantic HTML and scoped tokens. Prefer server components; client only for interaction. Keep internal Link prefetch disabled. No new dependency without approval. Test keyboard, focus, reduced motion, light/dark and responsive axe checks.
## Completion
Follow docs/DEVELOPMENT.md and report changed files, actual test results, blockers and approval requirements. Do not claim unrun tests passed.


V3 uses docs/DESIGN-SYSTEM.md and the browser checks in docs/DEVELOPMENT.md. Preserve both Google verification files. Defer performance certification.
