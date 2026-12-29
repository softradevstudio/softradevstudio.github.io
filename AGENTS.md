# Repository instructions
Read README.md and the relevant guides before editing. Use Node 22, npm ci and the committed lockfile. Next.js static export only; no runtime backend, paid service or new dependency without approval.
## Identity and branch safety
For local Git work use the owner-approved identity Muhammad Amir / softradevstudio@gmail.com for V3 and SSH alias git@github.com-softradevstudio. Verify with git config user.name, git config user.email, git remote -v and git branch --show-current. Configure repository-local identity only when authorized; never change global settings. Never impersonate the owner in API commits: connector and CI identities may differ; disclose actual attribution. Do not add Claude or other AI co-author trailers. Never commit credentials.
Work on feature/website-redesign-v3 for V3; do not modify main, merge, force push, change Pages settings or deploy without explicit owner approval. Stop if branch or identity is uncertain. Do not commit or push unless authorized for the task. Batch each milestone into one commit and one planned CI run; report failures before additional commits. Never rewrite history without approval.
## Content safety
PixelPrep and PDFPrep are the only real registered apps. Do not include SoundForge (not a studio product). Do not invent features, screenshots, ratings, store links, legal text or publisher IDs. Never commit confidential drafts to this public repository. Approval flags control export, not repository visibility. Preserve draft exclusion and legal security checks.
## Verification
Run node scripts/verify-docs.mjs, npm run typecheck, npm run lint, npm run build, and the tests in docs/DEVELOPMENT.md. CI must pass before milestone closure. Report failures, limitations and actual evidence; never claim unrun tests passed.


## V3
Use docs/DESIGN-SYSTEM.md and docs/BRAND-GUIDELINES.md. Preserve Infinite Flow, the app registry, canonical routes, support address and both public/google*.html files byte for byte. Do not change account settings. Validate app facts against current product evidence. Clearly label conceptual art.
Run essential checks in docs/DEVELOPMENT.md, inspect actual screenshot files and verify checksums. Use .github/workflows/verify-redesign.yml for the feature push. Stop and report a failed run before any corrective commit. Performance audits, benchmarks and release workflows are deferred for V3 design. Keep future thresholds in docs/RELEASE-READINESS.md. Never lower them without owner approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
