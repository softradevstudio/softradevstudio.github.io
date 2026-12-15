# Development
Use Node 22, npm ci, Python 3 for static preview. npm run dev for development; npm run generate:registry after app changes. Run:
```sh
node scripts/verify-docs.mjs
node --experimental-strip-types scripts/verify-applications.mjs
node --experimental-strip-types scripts/verify-legal-document.mjs
npm run typecheck
npm run lint
npm run build
git diff --exit-code -- src/content/apps/registry.generated.ts
```
Commit intentional generated registry changes before the clean-diff check. npm audit --audit-level=high. npm run format rewrites src; avoid unrelated churn.


Existing verification includes scripts/verify-cross-browser.cjs for Chromium, Firefox and WebKit, desktop/mobile viewport checks and retained screenshots. Follow [release readiness](RELEASE-READINESS.md) before requesting deployment approval.



## V3 local checks
Run npm ls --all and npm audit --audit-level=high. Start python3 -m http.server 8765 --bind 127.0.0.1 --directory out in a separate terminal. Use an isolated temporary directory for the same test tools as CI.
```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --no-save playwright@1.56.1 axe-core@4.11.1
export NODE_PATH="$tools/node_modules"
"$tools/node_modules/.bin/playwright" install chromium firefox webkit
mkdir -p design-screenshots
node scripts/verify-v3-design.cjs
node scripts/verify-design.cjs
node scripts/verify-cross-browser.cjs
node scripts/verify-seo.cjs http://127.0.0.1:8765
node scripts/verify-assets.cjs
bash scripts/verify-fixture.sh
shasum -a 256 design-screenshots/*.png > design-screenshots/checksums
shasum -a 256 -c design-screenshots/checksums
```
Inspect full pages and interaction details in both themes. Check widths 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920. Confirm mobile menu, focus, keyboard, motion preferences and contrast. Fixtures use a temporary copy on port 8766. Keep synthetic documents out of the real export. Fast CI runs Chromium. The Lighthouse and performance script unit tests use synthetic data only. Defer real performance audits and comparisons. Physical-device testing remains separate.
