# Softra Dev Studio
Independent mobile app studio website. PixelPrep is currently in development.
## Development
Use Node 22 and npm. Run `npm ci`, then `npm run dev`. Run `npm run build` to export to out/; preview with `python3 -m http.server 8765 --directory out`.
## Guides
- [Agent rules](AGENTS.md)
- [Claude Code](CLAUDE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Application onboarding](docs/APP-ONBOARDING.md)
- [Legal content](docs/LEGAL-CONTENT.md)
- [SEO](docs/SEO.md)
- [Development](docs/DEVELOPMENT.md)
- [Deployment](docs/DEPLOYMENT.md)
V2 is isolated on feature/website-redesign-v2. V1 is deployed from main. No production deployment without explicit owner approval.

See [V2 roadmap](docs/ROADMAP-V2.md) for development and performance milestones.

[Brand guidelines](docs/BRAND-GUIDELINES.md) · [Release readiness](docs/RELEASE-READINESS.md). Twelve task-specific Claude skills are documented in CLAUDE.md.


M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
