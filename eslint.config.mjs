import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
export default defineConfig([...nextVitals, ...nextTs, { files: ['src/app/not-found.tsx','src/app/apps/page.tsx','src/app/legal/page.tsx','src/app/apps/**/page.tsx','src/components/layout/brand.tsx','src/components/layout/site-shell.tsx','src/components/layout/navigation-links.tsx','src/components/company/sections.tsx','src/components/company/home-v2.tsx','src/components/applications/application-card.tsx','src/components/applications/application-landing.tsx'], rules: { '@next/next/no-html-link-for-pages': 'off' } }, globalIgnores(['.next/**','out/**','next-env.d.ts'])]);
