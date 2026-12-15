# Architecture
Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 and Zod 4. Node 22, npm lockfile. Static export to out/ with trailing slashes and unoptimized images. No runtime backend/database. Legacy root HTML is not part of the new export.
## Sources
- src/app: company pages, dynamic app and legal routes, sitemap, robots, social PNG and 404.
- src/config: company and canonical site configuration.
- src/content/apps: per-app config.ts and approved legal Markdown.
- src/lib/application-schema.ts and src/lib/applications.ts: schema and asset validation.
- scripts/generate-registry.mjs: deterministic build-time registry; commit generated changes.
- src/lib/legal-document.ts and src/lib/legal.ts: approval, path and metadata validation.
- src/components: shared layout, primitives, company, applications, legal and SEO.
- src/styles/tokens.css and src/app/globals.css: themes and responsive styling.
## Constraints
No runtime SSR, server actions, ISR or image optimization server. Legal routes use an internal not-found sentinel when empty; excluded from sitemap. Fonts are self-hosted at build time. Keep internal links prefetch disabled unless measured evidence supports changing it. Do not introduce proposed but uninstalled libraries without approval.


V3 uses server-rendered company sections and product pages. Client boundaries handle theme storage, the technology switch, crop study, disclosures and gallery controls. Pass only public values into interactive components. The ordered sections in src/components/applications/application-landing.tsx use the validated schema and append omitted keys with content. The public export includes both Google verification files unchanged. See [brand guidelines](BRAND-GUIDELINES.md).
