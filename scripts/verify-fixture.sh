#!/usr/bin/env bash
set -euo pipefail
# Build fixtures in a disposable copy, never in the real export.
fixture=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/landing-fixture.XXXXXX")
export GITHUB_WORKSPACE="${GITHUB_WORKSPACE:-$PWD}"
mkdir -p "$fixture"
tar --exclude=.git --exclude=node_modules --exclude=.next --exclude=out --exclude=design-screenshots -cf - . | tar -xf - -C "$fixture"
cd "$fixture"
npm ci --no-audit
mkdir -p src/content/apps/fixture-test public/assets/apps/fixture-test
cat > src/content/apps/fixture-test/config.ts <<'EOF'
import type {ApplicationConfig} from '@/lib/application-schema';
export default {slug:'fixture-test',name:'Fixture Test',tagline:'Test only',shortDescription:'Fixture description',description:'Isolated test content',category:'Test',status:'published',platforms:['android','ios'],featured:false,branding:{accent:'#3455f5',onAccent:'#ffffff',icon:'/assets/apps/fixture-test/test.svg'},presentation:{hero:'poster',type:'editorial',backdrop:'grid',gallery:'focus'},workflow:['First step','Second step'],screenshots:[1,2,3].map(i=>({src:'/assets/apps/fixture-test/test.svg',alt:'Fixture image '+i})),features:[{title:'Fixture feature',description:'Fixture feature text'}],useCases:['Fixture use case'],faq:[{question:'Fixture question?',answer:'Fixture answer.'}],stores:{googlePlay:'https://example.com/play',appStore:'https://example.com/ios'},support:'test@example.com',legal:{privacyPolicy:{approved:true,file:'fixture.md'},termsOfService:{approved:true,file:'terms.md'}},seo:{title:'Fixture Test',description:'Test only'}} satisfies ApplicationConfig;
EOF
printf '%s' '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="720"><rect width="360" height="720" fill="#3455f5"/></svg>' > public/assets/apps/fixture-test/test.svg
mkdir -p src/content/apps/fixture-test/legal
printf '%s\n' '---' 'version: 1.0.0' 'effectiveDate: 2020-01-01' '---' '## Fixture heading' '' 'Synthetic test content only.' > src/content/apps/fixture-test/legal/fixture.md
printf '%s\n' '' '[Safe link](https://example.com)' '' '[Unsafe](javascript:alert)' '' '[Data](data:text/html,test)' '' '<script>window.unsafe=true</script>' '' '<img src=x onerror=alert(1)>' >> src/content/apps/fixture-test/legal/fixture.md
mkdir -p src/content/apps/draft-test/legal
cat > src/content/apps/draft-test/config.ts <<'EOF'
import fixture from '../fixture-test/config';
import type {ApplicationConfig} from '@/lib/application-schema';
export default {...fixture,slug:'draft-test',name:'Draft Test',seo:{title:'Draft Test',description:'Draft fixture only'},status:'in-development',branding:{accent:'#3455f5',onAccent:'#ffffff'},screenshots:[],stores:{},legal:{privacyPolicy:{approved:false,file:'draft.md'}}} satisfies ApplicationConfig;
EOF
printf '%s' 'PRIVATE_DRAFT_TEST_MARKER' > src/content/apps/draft-test/legal/draft.md
cp src/content/apps/fixture-test/legal/fixture.md src/content/apps/fixture-test/legal/terms.md
npm run build
if grep -R -l 'PRIVATE_DRAFT_TEST_MARKER' out; then exit 1; fi
python3 -m http.server 8766 --bind 127.0.0.1 --directory out &
server=$!
trap 'kill "$server" || true' EXIT
for i in {1..30}; do curl -fsS http://127.0.0.1:8766/apps/fixture-test/ >/dev/null && break; sleep 1; done
node scripts/verify-landing-fixture.cjs
node scripts/verify-legal.cjs
node scripts/verify-seo.cjs http://127.0.0.1:8766 fixture
cd "$GITHUB_WORKSPACE"
test ! -e out/apps/fixture-test
