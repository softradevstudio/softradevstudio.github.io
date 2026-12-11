# Repository instructions
Read README.md and the relevant guides before editing. Use Node 22, npm ci and the committed lockfile. Next.js static export only; no runtime backend, paid service or new dependency without approval.
## Identity and branch safety
For local Git work use the owner-approved identity Muhammad Amir / amrafridi.29@gmail.com and SSH alias git@github.com-softradevstudio. Verify with git config user.name, git config user.email, git remote -v and git branch --show-current. Configure repository-local identity only when authorized; never change global settings. Never impersonate the owner in API commits: connector and CI identities may differ; disclose actual attribution. Do not add Claude or other AI co-author trailers. Never commit credentials.
Work on feature/website-redesign-v2 for V2; do not modify main, merge, force push, change Pages settings or deploy without explicit owner approval. Stop if branch or identity is uncertain. Do not commit or push unless authorized for the task. Batch each milestone into one commit and one planned CI run; report failures before additional commits. Never rewrite history without approval.
## Content safety
PixelPrep is the only real registered app. Do not include SoundForge (not a studio product). Do not invent features, screenshots, ratings, store links, legal text or publisher IDs. Never commit confidential drafts to this public repository. Approval flags control export, not repository visibility. Preserve draft exclusion and legal security checks.
## Verification
Run node scripts/verify-docs.mjs, npm run typecheck, npm run lint, npm run build, and the tests in docs/DEVELOPMENT.md. CI must pass before milestone closure. Report failures, limitations and actual evidence; never claim unrun tests passed.

V2 M4–M7: follow docs/ROADMAP-V2.md. Performance benchmarks are advisory; essential build, functional, security, accessibility and responsive checks remain mandatory. Restore mandatory performance gates in M8 before M9 release.

M6 approved identity: Infinite Flow. Follow docs/BRAND-GUIDELINES.md. Verify artifact files and checksum before claiming screenshot inspection. Do not change account profile settings without approval.



M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
