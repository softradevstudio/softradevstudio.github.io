const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch();
 try {
 const page = await browser.newPage({reducedMotion:'reduce'});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/');
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 for(const width of [320,390,768,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const theme of ['light','dark']){
   const toggle=page.getByRole('button',{name:'Dark mode'});
   if((await toggle.getAttribute('aria-pressed')) !== String(theme==='dark')) await toggle.click();
   await page.waitForFunction(t=> (document.documentElement.dataset.theme||'light')===t,theme);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow '+width+' '+theme);
   const result=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
   assert.equal(result.violations.length,0,JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
   await page.screenshot({path:'design-screenshots/'+width+'-'+theme+'.png',fullPage:true});
   console.log('PASS',width,theme);
  }
 }
 await page.reload(); await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 await page.keyboard.press('Tab'); assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');
 await page.keyboard.press('Enter'); assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
 assert.deepEqual(errors,[]);
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
