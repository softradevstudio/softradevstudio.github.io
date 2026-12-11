import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
const dir=mkdtempSync(join(tmpdir(),'lh-gate-'));
try{
 for(const [label,scores,other,expected] of [['median pass',[.75,.80,.82,.93,.84],1,0],['median fail',[.75,.79,.92,.93,.74],1,1],['other fail',[.95,.95,.95,.95,.95],.89,1]]){
  for(const route of ['home','pixelprep'])for(let i=1;i<=5;i++)writeFileSync(join(dir,'lighthouse-'+route+'-'+i+'.json'),JSON.stringify({requestedUrl:'http://127.0.0.1:8765/'+(route==='home'?'':'apps/pixelprep/'),categories:{performance:{score:scores[i-1]},accessibility:{score:i===1?other:1},seo:{score:1},'best-practices':{score:1}},audits:{'largest-contentful-paint':{numericValue:3000},'total-blocking-time':{numericValue:50}}}));
  const result=spawnSync(process.execPath,['scripts/verify-lighthouse.mjs',dir]);assert.equal(result.status,expected,label);console.log('PASS Lighthouse gate '+label);
 }
 rmSync(join(dir,'lighthouse-home-5.json'));assert.notEqual(spawnSync(process.execPath,['scripts/verify-lighthouse.mjs',dir]).status,0);console.log('PASS Lighthouse gate missing report');
}finally{rmSync(dir,{recursive:true,force:true});}
