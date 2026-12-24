# Legal content
This repository is public: never commit confidential drafts, even with approved: false. Keep sensitive review material outside Git. Only owner-reviewed text may be approved. Place approved Markdown in src/content/apps/<slug>/legal/ and reference basename in legal.privacyPolicy or legal.termsOfService with approved: true. False references are not read/exported; this is not access control for source files.
Exact frontmatter order:
```
---
version: 1.0.0
effectiveDate: YYYY-MM-DD
---
```
Use actual non-future ISO date (UTC validation), numeric three-part version and nonempty reviewed text. Basenames allow letters, digits, underscore, hyphen and .md. No traversal or escaping symlinks. Restricted Markdown: headings, paragraphs, lists, bold, HTTPS/mailto links; blank lines between blocks. Raw HTML escaped; no full GFM. Version and date displayed, history in Git. Routes /apps/<slug>/privacy-policy/ and /apps/<slug>/terms-of-service/ appear only when approved and valid; directory /legal/. PixelPrep documents are in src/content/apps/pixelprep/legal/; the approved flags in its config.ts control publication. Never approve merely to pass build. Check actual app data practices with owner, including ads and account deletion if applicable. Run legal unit and fixture browser tests; verify sitemap and draft exclusion. Internal sentinel supports empty exports.
