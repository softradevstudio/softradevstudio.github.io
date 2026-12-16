# Release readiness

The V3 design milestone uses .github/workflows/verify-redesign.yml on the feature branch. Follow [local checks](DEVELOPMENT.md). Do not dispatch release audits, diagnostics or deployment for this milestone.

## Design acceptance
- Check the exact candidate CI run. Review actual screenshot files and their checksums, including populated fixture and cross-browser captures. Check typography, both themes, focus, reduced motion, mobile navigation and gallery.
- Confirm the real export excludes synthetic data and drafts. Confirm Google ownership bytes, canonical paths, robots, XML, support, product evidence and accurate availability. Keep store links absent until authorized. Verify the owner-approved app-ads.txt record in the static export and after deployment.
- Record physical-device and assistive technology testing separately from browser automation.

## Future performance certification
Use .github/workflows/verify-release.yml on the approved exact candidate. Retain 24 compressed reports, three per primary route per device and one per supplementary route per device. Require median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms and median TBT <=200 ms. Require CLS <=0.1 and accessibility, best practices and SEO >=95 in every audit. Do not lower thresholds without explicit owner approval. Resource budgets remain advisory. Uncompressed and historical comparisons are optional in .github/workflows/performance-diagnostics.yml.

## Deployment boundary
Confirm the current production SHA and rollback source, Pages configuration, branding and support mailbox before release. Follow [deployment](DEPLOYMENT.md). Obtain explicit owner approval for merge, Pages changes and production deployment. Local results do not certify production HTTP behavior or Search Console indexing.
