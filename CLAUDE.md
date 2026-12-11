# Claude Code project context
Follow [AGENTS.md](AGENTS.md), [README.md](README.md) and [V2 roadmap](docs/ROADMAP-V2.md). Load only task-relevant guides and inspect current source.
## Skills
- add-application
- update-branding
- manage-assets
- manage-legal
- create-component
- verify-deployment
- create-page
- manage-design-system
- manage-seo
- verify-milestone
- optimize-performance
- review-code
Use matching skill under .claude/skills. Skills never authorize commits, legal approval or deployment. No AI co-author trailers. Report actual evidence and limitations.


M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
