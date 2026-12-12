const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch();try{
const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'});
await page.goto('http://127.0.0.1:8766/apps/fixture-test/');
assert(await page.getByRole('heading',{name:'Fixture Test',level:1}).isVisible());
const statusBadge=page.locator('.app-hero-copy .studio-badge').filter({hasText:/^Published$/});
 assert.equal(await statusBadge.count(),1);
 assert(await statusBadge.isVisible());
 const availability=page.locator('.product-facts > div').filter({has:page.locator('dt').filter({hasText:/^Availability$/})}).locator('dd');
 assert.equal(await availability.count(),1);
 assert(await availability.isVisible());
 assert.equal(await availability.innerText(),'Published');
for(const name of ['Features','Use cases','Screenshots','Frequently asked questions'])assert(await page.getByRole('heading',{name,exact:true}).isVisible());
assert.equal(await page.getByRole('link',{name:'Get on Google Play'}).getAttribute('href'),'https://example.com/play');
assert.equal(await page.getByRole('link',{name:'Get on App Store'}).getAttribute('href'),'https://example.com/ios');
const gallery=page.getByRole('region',{name:'Application screenshot gallery'});
assert.equal(await gallery.locator('img').count(),3);
await gallery.locator('img').evaluateAll(async imgs=>{for(const img of imgs){img.loading='eager';await img.decode();}});
await gallery.focus();await page.keyboard.press('End');
await page.waitForFunction(()=>document.querySelector('.app-gallery').scrollLeft>0);
const question=page.getByText('Fixture question?',{exact:true});await question.click();
assert(await page.getByText('Fixture answer.',{exact:true}).isVisible());await question.click();
assert(!(await page.getByText('Fixture answer.',{exact:true}).isVisible()));
for(const width of [390,1440]){await page.setViewportSize({width,height:900});for(const theme of ['light','dark']){
const toggle=page.getByRole('button',{name:'Dark mode'});if((await toggle.getAttribute('aria-pressed'))!==String(theme==='dark'))await toggle.click();
await page.waitForFunction(t=>(document.documentElement.dataset.theme||'light')===t,theme);
await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>v.id)));
await page.screenshot({path:process.env.GITHUB_WORKSPACE+'/design-screenshots/fixture-'+width+'-'+theme+'.png',fullPage:true});
console.log('PASS populated fixture',width,theme);
}}
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
