# Legal content
Place each approved Markdown document in src/content/apps/<slug>/legal/. Reference its basename in the application's legal configuration with approved: true only after owner review. Drafts (approved: false) are not read or exported. Each file starts with:
```
---
version: 1.0.0
effectiveDate: YYYY-MM-DD
---
```
Follow with reviewed policy text. Use blank lines between paragraphs, headings and lists. Supported Markdown is headings, paragraphs, ordered/unordered lists, bold and HTTPS/mailto links; raw HTML is escaped. Version and effective date are displayed; historical versions are retained through Git, not public archive routes. No real policy text is supplied by this project. The legal directory and application navigation list approved validated documents only. A reserved not-found sentinel supports empty static exports; verify it during CI. Do not approve a document merely to satisfy a build.
