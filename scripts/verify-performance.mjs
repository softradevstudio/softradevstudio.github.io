import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir=process.argv[2]||'design-screenshots';
const routes={home:'/',apps:'/apps/',pixelprep:'/apps/pixelprep/',about:'/about/',contact:'/contact/',legal:'/legal/'};
const summary={pages:{},failures:[]};
const median=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
for(const mode of ['mobile','desktop'])for(const [route,path] of Object.entries(routes)){
 const primary=['home','apps','pixelprep'].includes(route), count=primary?3:1;
 const runs=[];
 for(let i=1;i<=count;i++){
 const report=JSON.parse(readFileSync(dir+'/release-compressed-'+mode+'-'+route+'-'+i+'.json','utf8'));
 assert(!report.runtimeError);assert.equal(report.finalDisplayedUrl??report.finalUrl,report.requestedUrl);assert.equal(report.requestedUrl,'http://127.0.0.1:8768'+path);assert.equal(report.lighthouseVersion,'12.8.2');assert.equal(report.configSettings.formFactor,mode);
 const scores={};for(const key of ['performance','accessibility','best-practices','seo']){const score=report.categories[key]?.score;assert(Number.isFinite(score)&&score>=0&&score<=1);scores[key]=score;if(key!=='performance'&&score<.95)summary.failures.push(mode+' '+route+' '+key+' run '+i);}
 const metrics={};for(const [key,audit] of Object.entries({lcp:'largest-contentful-paint',fcp:'first-contentful-paint',tbt:'total-blocking-time',cls:'cumulative-layout-shift'})){const v=report.audits[audit]?.numericValue;assert(Number.isFinite(v)&&v>=0,audit);metrics[key]=v;}
 if(metrics.cls>.1)summary.failures.push(mode+' '+route+' CLS run '+i);
 runs.push({scores,...metrics});
 }
 const med={performance:median(runs.map(r=>r.scores.performance)),lcp:median(runs.map(r=>r.lcp)),fcp:median(runs.map(r=>r.fcp)),tbt:median(runs.map(r=>r.tbt))};
 if(primary){if(med.performance<(mode==='mobile'?.90:.95))summary.failures.push(mode+' '+route+' performance');if(med.tbt>200)summary.failures.push(mode+' '+route+' TBT');if(mode==='mobile'){if(med.lcp>2500)summary.failures.push(route+' LCP');if(med.fcp>1800)summary.failures.push(route+' FCP');}}
 summary.pages[mode+'-'+route]={runs,median:med};console.log(mode,route,JSON.stringify(med));
}
writeFileSync(dir+'/release-performance-summary.json',JSON.stringify(summary,null,2));
if(summary.failures.length){console.error(summary.failures);process.exitCode=1;}
