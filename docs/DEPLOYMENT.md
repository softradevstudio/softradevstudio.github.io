# Deployment
Legacy production main is 727b1832081589e11440f74fee0c04ed00b2db79. Last observed Pages configuration was main root; owner must reconfirm settings. Redesign remains on feature/website-redesign. No merge, settings change or deployment without explicit owner approval.

## Preparation
Milestone 9 verified commit 21537cb11f4dce28cc616b17125b82baedc6cff6 in CI 48877371297: all three browser engines, complete regression, median performance 86 both pages and other Lighthouse categories 100. New preparation commits require fresh verification. Review docs/RELEASE-READINESS.md and confirm public support mailbox, provisional branding and canonical origin https://softradevstudio.github.io.

## Approved release procedure
1. Obtain explicit owner approval of candidate and production release. Record current main SHA and Pages source/environment settings.
2. Merge the verified feature candidate into main without unrelated changes; verify resulting tree matches candidate. Record exact main SHA.
3. In repository Settings > Pages > Build and deployment, choose GitHub Actions. Review github-pages environment deployment branch restrictions and required reviewers if supported. The connector cannot configure these settings; owner performs UI steps.
4. In Actions > Deploy production Pages > Run workflow, select main, enter exact main SHA and DEPLOY confirmation. The workflow is manual only and checks branch and SHA. It builds and validates out/ with Node 22 and uploads only that directory using Pages artifact tooling. Deployment uses the github-pages environment. Do not assume environment reviewers are configured.
5. Verify deployment status and HTTPS homepage, about, apps, PixelPrep, contact, legal directory, 404 HTTP status, favicon, sitemap, robots, social PNG, Next assets, internal links, cache/compression and no fixture content. Verify app-ads.txt only when configured. Record deployment URL and SHA. No custom domain changes without separate confirmation.

## Rollback
If release fails, stop and obtain owner approval for rollback. If previous production was branch-based, revert the release changes on main using a normal revert commit (never force push), verify legacy root files match recorded rollback tree, restore Pages source to main root and verify legacy HTTPS site. If future previous production is Actions-based, revert to the known-good source tree using a normal commit and dispatch the approved rollback SHA. Record actual deployment status and verify public URLs. Switching source alone does not restore old content if main still contains redesigned files.

## Limits
Manual dispatch confirmation is not a substitute for environment reviewer protection. The deployment workflow cannot be end-to-end exercised without production authorization. Physical-device checks and production behavior remain post-approval tasks. Build-time fonts require network access. No paid runtime services.
