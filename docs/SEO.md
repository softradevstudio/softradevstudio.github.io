# SEO and static performance
Canonical origin in src/config/site.ts is https://softradevstudio.github.io. Change only after confirmed custom domain. src/lib/seo.ts generates unique route metadata, canonical URLs, Open Graph and Twitter cards. src/app/social-card.png/route.ts generates shared 1200x630 PNG. src/app/icon.svg supplies favicon. JSON-LD uses Organization/WebSite and WebPage for unreleased apps, SoftwareApplication for published apps. No invented ratings, prices or store listings.
Sitemap includes registered apps and approved legal routes; excludes drafts and sentinel. robots.txt references sitemap. Custom 404 noindex. Static internal navigation uses native anchors intentionally to reduce hydration overhead; full-page navigation is the trade-off. The Next-specific link lint rule has a scoped exception for these components; all other lint rules and browser navigation checks remain active. Optimize real images before commit; no runtime image server.
## AdMob
Only after owner supplies exact authorized seller line, add public/app-ads.txt and update the current absence assertion in scripts/verify-seo.cjs to verify exact approved content. Confirm developer website domain in store listing and root URL after authorized deployment. No placeholder IDs.


Font display uses swap; optional was tested but did not improve median performance.

Application landing images use Next Image with unoptimized static files, explicit dimensions and alt text. Verify the fixture gallery and branding with the isolated browser suite.

## V3 export
Check /sitemap.xml as XML against the registry, /robots.txt and both root-level Google HTML files via scripts/verify-seo.cjs and scripts/verify-v3-design.cjs. Preserve exact verification bytes. A local pass cannot establish crawler access. Investigate HTTP status, public headers and Search Console evidence before changing canonical strategy. Unreleased product pages use WebPage. Only published apps use SoftwareApplication.
