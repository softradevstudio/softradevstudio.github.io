import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir=process.argv[2]||'design-screenshots';
const summary={performanceThreshold:0.8,otherThreshold:0.9,runsPerPage:5,pages:{}};
let failed=false;
for(const route of ['home','pixelprep']){
 const runs=[];
 for(let i=1;i<=5;i++){
  const report=JSON.parse(readFileSync(dir+'/lighthouse-'+route+'-'+i+'.json','utf8'));
  assert(!report.runtimeError,'Lighthouse runtime error');
  const expected='http://127.0.0.1:8765/'+(route==='home'?'':'apps/pixelprep/');
  assert.equal(report.requestedUrl,expected);
  const scores={};
  for(const key of ['performance','accessibility','best-practices','seo']){
   const score=report.categories[key]?.score;
   assert(typeof score==='number'&&Number.isFinite(score)&&score>=0&&score<=1,'Invalid '+key);
   scores[key]=score;
   if(key!=='performance'&&score<0.9)failed=true;
  }
  runs.push({run:i,scores,lcpMs:report.audits['largest-contentful-paint'].numericValue,tbtMs:report.audits['total-blocking-time'].numericValue});
 }
 const medianPerformance=runs.map(r=>r.scores.performance).sort((a,b)=>a-b)[2];
 if(medianPerformance<0.8)failed=true;
 summary.pages[route]={runs,medianPerformance,medianLcpMs:runs.map(r=>r.lcpMs).sort((a,b)=>a-b)[2]};
 console.log(route,JSON.stringify(summary.pages[route]));
}
writeFileSync(dir+'/lighthouse-summary.json',JSON.stringify(summary,null,2));
if(failed){console.error('Lighthouse acceptance failed');process.exitCode=1;}else console.log('PASS Lighthouse: five audits per page, median performance >=80, all other scores >=90');
