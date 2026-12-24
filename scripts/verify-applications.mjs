import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {applicationSchema} from '../src/lib/application-schema.ts';
import pixelprep from '../src/content/apps/pixelprep/config.ts';
assert(applicationSchema.safeParse(pixelprep).success);
const cases=[
 ['invalid layout',{presentation:{hero:'unknown'}}],
 ['duplicate section',{presentation:{order:['features','features']}}],
 ['empty workflow',{workflow:['']}],
 ['invalid slug',{slug:'Bad Slug'}],
 ['invalid status',{status:'unknown'}],
 ['empty name',{name:''}],
 ['empty platforms',{platforms:[]}],
 ['invalid email',{support:'invalid'}],
 ['invalid color',{branding:{accent:'red',onAccent:'#ffffff'}}],
 ['asset traversal',{screenshots:[{src:'/assets/apps/pixelprep/../x.png',alt:'Test'}]}],
 ['missing alt',{screenshots:[{src:'/assets/apps/pixelprep/x.png',alt:''}]}],
 ['premature store',{stores:{googlePlay:'https://play.google.com/store/apps/details?id=test'}}],
 ['insecure store',{status:'published',stores:{googlePlay:'http://example.com'},legal:{privacyPolicy:{approved:true,file:'privacy.md'}}}],
 ['published without store',{status:'published'}],
 ['published without privacy',{status:'published',stores:{googlePlay:'https://play.google.com/store/apps/details?id=test'},legal:{}}],
 ['unknown field',{unexpected:true}]
];
for(const [name,patch] of cases){assert(!applicationSchema.safeParse({...pixelprep,...patch}).success,name);console.log('PASS schema',name);}
assert(applicationSchema.safeParse({...pixelprep,status:'published',stores:{googlePlay:'https://play.google.com/store/apps/details?id=test'},legal:{privacyPolicy:{approved:true,file:'privacy.md'}}}).success);
const generator=resolve('scripts/generate-registry.mjs');
const temp=mkdtempSync(join(tmpdir(),'studio-registry-'));
try{
 const root=join(temp,'src/content/apps');
 for(const slug of ['zeta-test','alpha-test','pixelprep']){mkdirSync(join(root,slug),{recursive:true});writeFileSync(join(root,slug,'config.ts'),'export default {};');}
 const generate=()=>execFileSync(process.execPath,[generator],{cwd:temp,stdio:'pipe'});
 generate();const output=readFileSync(join(root,'registry.generated.ts'),'utf8');
 assert(output.includes('./alpha-test/config')&&output.includes('./zeta-test/config')&&output.includes('./pixelprep/config'));
 assert(output.indexOf('./alpha-test/config')<output.indexOf('./pixelprep/config'));
 generate();assert.equal(readFileSync(join(root,'registry.generated.ts'),'utf8'),output);
 rmSync(join(root,'zeta-test'),{recursive:true});generate();assert(!readFileSync(join(root,'registry.generated.ts'),'utf8').includes('zeta-test'));
 mkdirSync(join(root,'missing-config'));assert.throws(generate);rmSync(join(root,'missing-config'),{recursive:true});
 mkdirSync(join(root,'Invalid Slug'));writeFileSync(join(root,'Invalid Slug','config.ts'),'export default {};');assert.throws(generate);
 console.log('PASS discovery: multiple apps, deterministic order, removal, missing config, invalid directory');
}finally{rmSync(temp,{recursive:true,force:true});}
