const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch();try{const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'});
const normal='http://127.0.0.1:8765',fixture='http://127.0.0.1:8766';
await page.goto(normal+'/legal/');assert(await page.getByText('No application legal documents have been published yet.').isVisible());
for(const kind of ['privacy-policy','terms-of-service'])assert.equal((await page.request.get(normal+'/apps/pixelprep/'+kind+'/')).status(),404);
assert.equal((await page.request.get(fixture+'/apps/draft-test/privacy-policy/')).status(),404);
await page.goto(fixture+'/legal/');// The global app directory links registered apps, independently of legal approval.
assert.equal(await page.locator('main').getByText('Draft Test',{exact:false}).count(),0);
assert.equal(await page.locator('a[href^="/apps/draft-test/"]:not([href="/apps/draft-test/"])').count(),0);
for(const [base,path,label] of [[normal,'/legal/','empty-directory'],[fixture,'/legal/','directory'],[fixture,'/apps/fixture-test/privacy-policy/','privacy'],[fixture,'/apps/fixture-test/terms-of-service/','terms']]){
 await page.goto(base+path);
 if(label==='privacy'||label==='terms'){assert(await page.getByRole('heading',{name:label==='privacy'?'Privacy policy':'Terms of service',level:1}).isVisible());assert(await page.getByRole('heading',{name:'Fixture heading'}).isVisible());assert(await page.getByText('Version 1.0.0',{exact:false}).isVisible());assert.equal(await page.locator('article script,article img,article a[href^="javascript:"],article a[href^="data:"]').count(),0);assert(await page.getByRole('link',{name:'Safe link'}).isVisible());}
 for(const width of [390,1440]){await page.setViewportSize({width,height:900});for(const theme of ['light','dark']){const toggle=page.getByRole('button',{name:'Dark mode'});if((await toggle.getAttribute('aria-pressed'))!==String(theme==='dark'))await toggle.click();await page.waitForFunction(t=>(document.documentElement.dataset.theme||'light')===t,theme);await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:process.env.GITHUB_WORKSPACE+'/design-screenshots/legal-'+label+'-'+width+'-'+theme+'.png',fullPage:true});const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));console.log('PASS legal',label,width,theme);}}
}
await page.goto(fixture+'/apps/fixture-test/');const nav=page.getByRole('navigation',{name:'Application legal documents'});assert(await nav.getByRole('link',{name:'Privacy policy'}).isVisible());await nav.getByRole('link',{name:'Terms of service'}).click();await page.waitForURL('**/apps/fixture-test/terms-of-service/');
await page.goto(fixture+'/apps/draft-test/');assert.equal(await page.getByRole('navigation',{name:'Application legal documents'}).count(),0);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
