> Historical V2 reference. Follow [V3 guidance](DESIGN-SYSTEM.md) for current work.

# V2 roadmap
M0 visual direction, M1 mockups, M2 design system and M3 homepage: owner approved.
M4 application catalog and reusable landing pages: owner approved.
M5 remaining pages: owner approved; M6 branding, documentation and AI skills: owner approved; M7 integrated visual and functional verification: owner approved; M8 dedicated performance optimization: current candidate; M9 production release.
M4–M7 require TypeScript, lint, build, security, registry/legal, functional, responsive, accessibility, cross-browser and visual checks. Lighthouse is optional advisory via repository variable RUN_ADVISORY_LIGHTHOUSE=true; resource budgets report warnings. No threshold failures block development. M8 restores mandatory performance audits, Core Web Vitals, bundle and asset budgets; retain existing median mobile >=90 and desktop >=95, other categories >=95, and agree final targets before release. M9 requires exact candidate verification and explicit owner approval. One atomic commit per milestone; no merge or deployment without approval.



M8–M9: fast automatic CI runs without Lighthouse. Manual release verification requires 24 compressed reports (three per primary route per device, one per supplementary route per device), median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Uncompressed and historical baseline audits are optional diagnostics. Resource budgets remain advisory. Never lower thresholds without explicit owner approval.
Fast CI: .github/workflows/verify-redesign.yml. Release: .github/workflows/verify-release.yml. Diagnostics: .github/workflows/performance-diagnostics.yml. Initial certification is restricted to the approved predecessor push; manual dispatch becomes available after default-branch integration. Deployment remains separately authorized.
