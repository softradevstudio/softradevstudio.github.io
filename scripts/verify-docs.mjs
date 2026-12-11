import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const names=["add-application","update-branding","manage-assets","manage-legal","create-component","verify-deployment","create-page","manage-design-system","manage-seo","verify-milestone","optimize-performance","review-code"];
const docs=['README.md','AGENTS.md','CLAUDE.md',...['ARCHITECTURE','DESIGN-SYSTEM','APP-ONBOARDING','LEGAL-CONTENT','SEO','DEVELOPMENT','DEPLOYMENT','BRAND-GUIDELINES','DESIGN-SYSTEM-V2','ROADMAP-V2','RELEASE-READINESS'].map(n=>'docs/'+n+'.md')];
const skills=names.map(n=>'.claude/skills/'+n+'/SKILL.md');
assert.deepEqual(readdirSync('.claude/skills',{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name).sort(),[...names].sort());
for(const file of [...docs,...skills]){
 const body=readFileSync(file,'utf8');assert(body.trim().length>100,file);
 for(const m of body.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)){const target=m[1].split('#')[0];if(target&&!/^[a-z]+:/i.test(target))assert(existsSync(resolve(dirname(file),target)),file+': '+target);}
 if(skills.includes(file)){const name=file.split('/')[2];assert(body.startsWith('---\nname: '+name+'\ndescription: '));assert(/^---\nname: [a-z-]+\ndescription: [^\n]+\n---\n/.test(body));for(const phrase of ['AGENTS.md','docs/DEVELOPMENT.md','Do not modify main','explicit owner approval'])assert(body.includes(phrase),file+': '+phrase);}
 for(const m of body.matchAll(/(?:src|scripts|docs|\.github)\/[\w./-]+\.(?:tsx?|css|mjs|cjs|md|yml|svg)\b/g))assert(existsSync(m[0]),file+': '+m[0]);
}
const pkg=JSON.parse(readFileSync('package.json','utf8'));assert.equal(pkg.engines.node,'22.x');for(const name of ['dev','build','lint','typecheck','generate:registry'])assert(pkg.scripts[name]);
const fast=readFileSync('.github/workflows/verify-redesign.yml','utf8');const release=readFileSync('.github/workflows/verify-release.yml','utf8');const diagnostics=readFileSync('.github/workflows/performance-diagnostics.yml','utf8');const workflow=fast+release+diagnostics;assert(!fast.includes('lighthouse@'));assert(release.includes('workflow_call:'));assert(release.includes('Content-Encoding: gzip'));assert(diagnostics.includes('workflow_dispatch:'));for(const s of ['feature/**','contents: read','lighthouse@12.8.2','for attempt in $(seq 1 "$count")','node scripts/verify-performance.mjs','node scripts/verify-performance-test.mjs','for mode in mobile desktop','count=3','playwright@1.56.1','axe-core@4.11.1','node scripts/verify-docs.mjs'])assert(workflow.includes(s),s);
const gate=readFileSync('scripts/verify-performance.mjs','utf8');for(const s of ["mode==='mobile'?.90:.95",'score<.95','metrics.cls>.1','med.tbt>200','med.lcp>2500','med.fcp>1800','count=primary?3:1'])assert(gate.includes(s),s);
assert(!/uses:.*deploy-pages/.test(workflow));const agents=readFileSync('AGENTS.md','utf8');for(const s of ['Muhammad Amir','git@github.com-softradevstudio','Do not add Claude','Never commit confidential drafts','explicit owner approval'])assert(agents.includes(s),s);
console.log('PASS documentation: 14 guides, 12 skills, links, source paths, CI and safety invariants');
