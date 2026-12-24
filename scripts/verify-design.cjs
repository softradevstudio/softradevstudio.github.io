const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch();
 try {
 const page = await browser.newPage({reducedMotion:'reduce'});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765/');
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const theme of ['light','dark']){
   const toggle=page.getByRole('button',{name:'Dark mode'});
   if((await toggle.getAttribute('aria-pressed')) !== String(theme==='dark')) await toggle.click();
   await page.waitForFunction(t=> (document.documentElement.dataset.theme||'dark')===t,theme);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow '+width+' '+theme);
   const result=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
   assert.equal(result.violations.length,0,JSON.stringify(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
   await page.screenshot({path:'design-screenshots/'+width+'-'+theme+'.png',fullPage:true});
   console.log('PASS',width,theme);
  }
 }
 await page.setViewportSize({width:390,height:900});
 await page.locator('.company-mobile-menu summary').click();
 await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Apps'}).click();
 await page.waitForURL('**/apps/');
 assert(await page.getByRole('heading',{name:'PixelPrep'}).isVisible());
 for(const route of ['about','apps','contact']){
  await page.goto('http://127.0.0.1:8765/'+route+'/');
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  assert(await page.locator('h1').count()===1);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
  assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>v.id)));
  await page.screenshot({path:'design-screenshots/'+route+'-mobile.png',fullPage:true});
  console.log('PASS route',route);
 }
 await page.goto('http://127.0.0.1:8765/apps/');
 for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const theme of ['light','dark']){
   const toggle=page.getByRole('button',{name:'Dark mode'});
   if((await toggle.getAttribute('aria-pressed'))!==String(theme==='dark'))await toggle.click();
   await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
   assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>v.id)));
   await page.screenshot({path:'design-screenshots/catalog-'+width+'-'+theme+'.png',fullPage:true});
   console.log('PASS catalog',width,theme);
  }
 }
 await page.getByRole('link',{name:'Explore PixelPrep'}).click();
 await page.waitForURL('**/apps/pixelprep/');
 assert(await page.getByRole('heading',{name:'PixelPrep',level:1}).isVisible());
 const statusBadge=page.locator('.app-hero-copy .studio-badge').filter({hasText:/^In development$/});
 assert.equal(await statusBadge.count(),1);
 assert(await statusBadge.isVisible());
 const availability=page.locator('.product-facts > div').filter({has:page.locator('dt').filter({hasText:/^Availability$/})}).locator('dd');
 assert.equal(await availability.count(),1);
 assert(await availability.isVisible());
 assert.equal(await availability.innerText(),'In development');
 assert.equal(await page.getByRole('heading',{name:'About PixelPrep'}).count(),1);
 assert.equal(await page.getByRole('heading',{name:'Support for PixelPrep'}).count(),1);
 assert.equal(await page.locator('.app-gallery,.app-store-button').count(),0);
 assert.equal(await page.getByRole('navigation',{name:'Application legal documents'}).getByRole('link').count(),2);
 for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const theme of ['light','dark']){
   const toggle=page.getByRole('button',{name:'Dark mode'});
   if((await toggle.getAttribute('aria-pressed'))!==String(theme==='dark'))await toggle.click();
   await page.waitForFunction(t=>(document.documentElement.dataset.theme||'dark')===t,theme);
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
   assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>v.id)));
   await page.screenshot({path:'design-screenshots/pixelprep-'+width+'-'+theme+'.png',fullPage:true});
   console.log('PASS PixelPrep',width,theme);
  }
 }
 for(const [route,label] of [['/about/','about'],['/contact/','contact'],['/legal/','legal'],['/404.html','404']]){
  await page.goto('http://127.0.0.1:8765'+route);
  assert.equal(await page.locator('h1').count(),1);
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
   await page.setViewportSize({width,height:900});
   for(const theme of ['light','dark']){
    const toggle=page.getByRole('button',{name:'Dark mode'});
    if((await toggle.getAttribute('aria-pressed'))!==String(theme==='dark'))await toggle.click();
    await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const audit=await page.evaluate(()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
    assert.equal(audit.violations.length,0,JSON.stringify(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
    await page.screenshot({path:'design-screenshots/m5-'+label+'-'+width+'-'+theme+'.png',fullPage:true});
    console.log('PASS secondary',label,width,theme);
   }
  }
 }
 await page.goto('http://127.0.0.1:8765/contact/');
 assert.equal(await page.getByRole('link',{name:'Email the studio',exact:true}).getAttribute('href'),'mailto:softradevstudio.support@gmail.com');
 await page.goto('http://127.0.0.1:8765/404.html');
 await page.getByRole('link',{name:'Back to home',exact:true}).click();
 await page.waitForURL('http://127.0.0.1:8765/');
 await page.goto('http://127.0.0.1:8765/');
 await page.evaluate(()=>document.fonts.ready);
 assert(await page.evaluate(()=>[...document.fonts].some(f=>f.status==='loaded'&&/inter/i.test(f.family))&&[...document.fonts].some(f=>f.status==='loaded'&&/space.?grotesk/i.test(f.family))),'Expected both web fonts loaded');
 await page.reload(); await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 await page.keyboard.press('Tab'); assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Skip to content');
 await page.keyboard.press('Enter'); await page.waitForFunction(()=>document.activeElement?.id==='main'&&location.hash==='#main',null,{timeout:5000}); assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
 assert.deepEqual(errors,[]);
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
