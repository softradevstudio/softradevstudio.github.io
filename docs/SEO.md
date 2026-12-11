# SEO and static performance
Canonical origin in src/config/site.ts is https://softradevstudio.github.io. Change only after confirmed custom domain. src/lib/seo.ts generates unique route metadata, canonical URLs, Open Graph and Twitter cards. src/app/social-card.png/route.ts generates shared 1200x630 PNG. src/app/icon.svg supplies favicon. JSON-LD uses Organization/WebSite and WebPage for unreleased apps, SoftwareApplication for published apps. No invented ratings, prices or store listings.
Sitemap includes registered apps and approved legal routes; excludes drafts and sentinel. robots.txt references sitemap. Custom 404 noindex. Static internal navigation uses native anchors intentionally to reduce hydration overhead; full-page navigation is the trade-off. The Next-specific link lint rule has a scoped exception for these components; all other lint rules and browser navigation checks remain active. Optimize real images before commit; no runtime image server.
M4–M7 Lighthouse is optional and non-blocking. M8 restores five sequential audits per page, median mobile performance >=90 and desktop >=95 and other categories >=95 each run. Resource budgets remain advisory in M8. Lab scores are not field data.
## AdMob
Only after owner supplies exact authorized seller line, add public/app-ads.txt and update the current absence assertion in scripts/verify-seo.cjs to verify exact approved content. Confirm developer website domain in store listing and root URL after authorized deployment. No placeholder IDs.

M8–M9: scripts/verify-performance.mjs is mandatory. Retain 36 uncompressed candidate reports (five per primary route per device, one per supplementary route per device), summary and 12 matched compressed diagnostic reports. Primary median mobile performance >=90, desktop >=95, mobile LCP <=2500 ms, FCP <=1800 ms, median TBT <=200 ms; every audit CLS <=0.1 and accessibility, best practices and SEO >=95. Resource budgets are advisory. Never lower thresholds without explicit owner approval.

Font display uses swap; optional was tested but did not improve median performance.

Application landing images use native img with explicit dimensions, alt text and lazy gallery loading; the image lint exception is confined to this component because the static export has no image optimization server. Verify actual fixture gallery and branding in CI.

V2 M8 acceptance baseline: median performance minimum 90 mobile and 95 desktop (aspirational 95+); all other categories remain minimum 95 on every run. M9 verifies the exact release candidate.

M8 mandatory gate: scripts/verify-performance.mjs checks 36 candidate audits, five per primary route per device, mobile median LCP <=2500 ms and FCP <=1800 ms, median TBT <=200 ms, CLS <=0.1 every audit, non-performance scores >=95 every audit. Separate matched gzip experiments are diagnostic only. Resource budgets remain advisory. No threshold reductions without owner approval. Field INP is not certified by lab audits. Active navigation is rendered at build time; the existing theme client remains unchanged. Dependency upgrades deferred until compatibility can be verified.
