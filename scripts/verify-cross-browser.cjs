const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const base='http://127.0.0.1:8765';
(async()=>{
mkdirSync('design-screenshots',{recursive:true});
for(const [name,engine] of Object.entries(process.env.VERIFY_FAST==='1'?{chromium}:{chromium,firefox,webkit})){
 const browser=await engine.launch();
 try{
 for(const width of [390,1440]){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',hasTouch:width===390});
 try{
 // Routing disables the HTTP cache, so repeated navigations must return a fresh 200.
 await context.route('**/*',route=>route.continue());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/');
 // macOS WebKit uses Option-Tab to include links in sequential focus.
 const focusKey = name==='webkit' && process.platform==='darwin' ? 'Alt+Tab' : 'Tab';
 await page.keyboard.press(focusKey);assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');
 await page.keyboard.press('Enter');await page.waitForFunction(()=>document.activeElement?.id==='main');
 const toggle=page.getByRole('button',{name:'Dark mode'});if((await toggle.getAttribute('aria-pressed'))!=='true')await toggle.click();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 if(width===390){await page.locator('.company-mobile-menu summary').click();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Apps'}).click();}
 else await page.locator('.company-desktop-nav').getByRole('link',{name:'Apps'}).click();
 await page.waitForURL('**/apps/');await page.getByRole('link',{name:'Explore PixelPrep'}).click();await page.waitForURL('**/apps/pixelprep/');
 await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 for(const route of ['/','/about/','/apps/','/contact/','/legal/','/apps/pixelprep/']){
 const response=await page.goto(base+route);assert.equal(response.status(),200);
 assert.equal(await page.locator('h1').count(),1);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert(!(await page.locator('body').innerText()).match(/SoundForge|Fixture Test|PRIVATE_DRAFT_TEST_MARKER/));
 await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 const active=route==='/apps/pixelprep/'?'/apps/':route;
 const nav=width===390?page.getByRole('navigation',{name:'Mobile navigation',includeHidden:true}):page.getByRole('navigation',{name:'Main navigation'});
 await nav.locator('a[aria-current]').waitFor({state:'attached'});
 assert.equal(await nav.locator('a[aria-current]').count(),1);
 assert.equal(await nav.locator('a[aria-current]').getAttribute('href'),active);
 assert.equal(await nav.locator('a[aria-current]').getAttribute('aria-current'),active===route?'page':'location');
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 const audit=await page.evaluate(()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>v.id)));
 {
 const stem='design-screenshots/cross-'+name+'-'+width+'-'+(route==='/'?'home':route.split('/').filter(Boolean).join('-'));
 await page.evaluate(()=>document.fonts.ready);if(process.env.VERIFY_FAST!=='1')await page.screenshot({path:stem+'-dark.png',fullPage:true});
 await toggle.click();await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');const lightAudit=await page.evaluate(()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));assert.equal(lightAudit.violations.length,0,JSON.stringify(lightAudit.violations.map(v=>v.id)));if(process.env.VERIFY_FAST!=='1')await page.screenshot({path:stem+'-light.png',fullPage:true});
 await toggle.click();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 }
 console.log('PASS cross-browser',name,width,route);
 }
 assert.deepEqual(errors,[]);
 }finally{await context.close();}
 }
 }finally{await browser.close();}
}
})().catch(e=>{console.error(e);process.exitCode=1;});
