import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync,unlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
const dir=mkdtempSync(join(tmpdir(),'m8-gate-'));
const routes={home:'/',apps:'/apps/',pixelprep:'/apps/pixelprep/',about:'/about/',contact:'/contact/',legal:'/legal/'};
const cases=[
 ['boundary pass',()=>{},0],
 ['mobile median fail',r=>{r.categories.performance.score=.89},1],
 ['desktop median fail',r=>{if(r.configSettings.formFactor==='desktop')r.categories.performance.score=.94},1],
 ['LCP fail',r=>{r.audits['largest-contentful-paint'].numericValue=2501},1],
 ['FCP fail',r=>{r.audits['first-contentful-paint'].numericValue=1801},1],
 ['TBT fail',r=>{r.audits['total-blocking-time'].numericValue=201},1],
 ['CLS single fail',(r,i)=>{if(i===1)r.audits['cumulative-layout-shift'].numericValue=.101},1],
 ...['accessibility','seo','best-practices'].map(k=>[k+' single fail',(r,i)=>{if(i===1)r.categories[k].score=.94},1]),
 ['runtime error',r=>{r.runtimeError={code:'TEST'}},1],
 ['invalid metric',r=>{r.audits['total-blocking-time'].numericValue=null},1],
 ['wrong route',r=>{r.requestedUrl='http://127.0.0.1:8768/wrong/'},1],
 ['wrong final route',r=>{r.finalDisplayedUrl='http://127.0.0.1:8768/wrong/'},1],
 ['wrong version',r=>{r.lighthouseVersion='0'},1],
 ['wrong device',r=>{r.configSettings.formFactor='unknown'},1],
 ['median tolerates one low score',(r,i)=>{if(i===1)r.categories.performance.score=.5},0],
 ['missing report',()=>{},1],
];
try{
 for(const [label,mutate,expected] of cases){
 for(const mode of ['mobile','desktop'])for(const [route,path] of Object.entries(routes))for(let i=1;i<= (['home','apps','pixelprep'].includes(route)?3:1);i++){
 const url='http://127.0.0.1:8768'+path;
 const report={requestedUrl:url,finalDisplayedUrl:url,lighthouseVersion:'12.8.2',configSettings:{formFactor:mode},categories:{performance:{score:mode==='mobile'?.90:.95},accessibility:{score:.95},seo:{score:.95},'best-practices':{score:.95}},audits:Object.fromEntries(Object.entries({'largest-contentful-paint':2500,'first-contentful-paint':1800,'total-blocking-time':200,'cumulative-layout-shift':.1}).map(([k,v])=>[k,{numericValue:v}]))};
 mutate(report,i);writeFileSync(join(dir,'release-compressed-'+mode+'-'+route+'-'+i+'.json'),JSON.stringify(report));
 }
 if(label==='missing report')unlinkSync(join(dir,'release-compressed-mobile-home-3.json'));
 const result=spawnSync(process.execPath,['scripts/verify-performance.mjs',dir],{encoding:'utf8'});
 assert.equal(result.status,expected,label+' '+result.stderr);console.log('PASS M8 gate '+label);
 }
}finally{rmSync(dir,{recursive:true,force:true});}
