const { chromium } = require('playwright');
const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const assert = require('node:assert/strict');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:3000';
const output = process.env.QA_SCREENSHOT_DIR || '/tmp/gh-studio-qa';
const credentials = process.env.QA_PREVIEW_PASSWORD ? {username:'studio',password:process.env.QA_PREVIEW_PASSWORD} : undefined;
const routes=['/','/palvelut','/palvelut/brandi','/palvelut/sisallot','/palvelut/verkkosivut','/palvelut/kampanjat','/tyot','/tyot/ghoulhouse-verkkosivut','/tyot/tyomaa-sisalto-konsepti','/tyot/kylpyhuone-konsepti','/studio','/hinnasto','/growth-pilot','/journal','/journal/verkkosivut-itse-vai-ammattilaiselta','/journal/rakennusyrityksen-some','/journal/tyomaakuvat-sosiaaliseen-mediaan','/yhteys','/evasteet','/tietosuoja'];
(async()=>{
 mkdirSync(output,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const context=await browser.newContext({httpCredentials:credentials,viewport:{width:1440,height:900},reducedMotion:'reduce'});
 const page=await context.newPage();const issues=[], checks=[], external=[];
 page.on('pageerror',err=>issues.push('pageerror: '+err.message));
 page.on('request',req=>{if(!req.url().startsWith(base) && /^https?:/.test(req.url()))external.push(req.url());});
 for(const route of routes){
  for(const width of [390,1440]){
   await page.setViewportSize({width,height:900});
   const response=await page.goto(base+route,{waitUntil:'networkidle'});
   assert.equal(response.status(),200,route);
   const dimensions=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,main:document.querySelectorAll('main').length,meta:document.querySelector('meta[name=robots]')?.content,broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src)}));
   assert.ok(dimensions.scroll<=width+1,route+' at '+width+' overflow: '+JSON.stringify(dimensions));
   assert.equal(dimensions.h1,1,route+' h1');
   assert.equal(dimensions.main,1,route+' main');
   assert.ok(dimensions.meta?.includes('noindex'),route+' robots');
   assert.equal(dimensions.broken.length,0,route+' failed images');
   checks.push({route,width,status:response.status(),overflow:dimensions.scroll-width});
   if(['/','/tyot','/hinnasto','/yhteys'].includes(route)) await page.screenshot({path:join(output,(route==='/'?'home':route.slice(1))+'-'+width+'.png'),fullPage:true});
  }
 }
 for(const width of [320,768,1024,1920]){
  await page.setViewportSize({width,height:900});await page.goto(base+'/',{waitUntil:'networkidle'});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  assert.ok(overflow<=1,'home '+width+' overflow '+overflow);checks.push({route:'/',width,overflow});
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/',{waitUntil:'networkidle'});
 await page.getByLabel('Avaa valikko').click();await page.getByRole('dialog',{name:'Sivuston valikko'}).waitFor();
 await page.keyboard.press('Escape');await page.getByLabel('Avaa valikko').waitFor();
 assert.equal(await page.evaluate(()=>document.activeElement?.tagName),'SUMMARY','menu focus restored');
 await page.getByRole('tab').first().focus();await page.keyboard.press('ArrowDown');assert.equal(await page.getByRole('tab').nth(1).getAttribute('aria-selected'),'true');
 checks.push({interaction:'menu/Escape/focus and keyboard tabs',pass:true});
 await page.goto(base+'/tyot',{waitUntil:'networkidle'});await page.getByRole('button',{name:'Konsepti',exact:true}).click();
 assert.equal(await page.locator('.st-project-card').count(),2);await page.getByRole('button',{name:'Oma työ',exact:true}).click();assert.equal(await page.locator('.st-project-card').count(),1);
 await page.goto(base+'/journal',{waitUntil:'networkidle'});await page.getByRole('button',{name:'Sisällöt',exact:true}).click();assert.equal(await page.locator('.st-project-card').count(),2);checks.push({interaction:'portfolio and journal filters',pass:true});
 await page.goto(base+'/yhteys?palvelu=growth',{waitUntil:'networkidle'});
 assert.equal(await page.locator('#st-interest').inputValue(),'growth');
 await page.getByRole('button',{name:'Testaa kartoituslomake'}).click();await page.getByText('Tarkista merkityt kentät.').waitFor();
 await page.locator('#st-name').fill('Test Fixture');await page.locator('#st-company').fill('Example Oy');await page.locator('#st-email').fill('fixture@example.invalid');
 const submitted=page.waitForResponse(resp=>resp.url().endsWith('/api/studio-assessment')&&resp.request().method()==='POST');
 await page.getByRole('button',{name:'Testaa kartoituslomake'}).click();assert.equal((await submitted).status(),503);await page.getByText(/Tiedot tarkistettu. Ei lähetetty/).waitFor();
 checks.push({interaction:'contact preselection, invalid validation, valid disabled server response',pass:true});
 const api=context.request;
 const invalid=await api.post(base+'/api/studio-assessment',{data:{name:'x'}});assert.equal(invalid.status(),422);
 const tooLarge=await api.post(base+'/api/studio-assessment',{data:{name:'x'.repeat(12000)}});assert.equal(tooLarge.status(),413);
 const origin=await api.post(base+'/api/studio-assessment',{headers:{Origin:'https://example.invalid'},data:{name:'x'}});assert.equal(origin.status(),403);
 const blocked=await api.post(base+'/api/leads',{data:{}});assert.equal(blocked.status(),503);
 assert.equal((await api.post(base+'/api/stripe/webhook',{data:{}})).status(),503);
 assert.equal((await api.get(base+'/api/health/lead-storage')).status(),503);
 checks.push({interaction:'API invalid 422, size 413, origin 403, legacy lead/webhook/health 503',pass:true});
 assert.equal((await api.get(base+'/palvelut/no-such-service')).status(),404);
 assert.equal((await api.get(base+'/referenssit',{maxRedirects:0})).status(),308);
 assert.equal((await api.get(base+'/growth',{maxRedirects:0})).status(),308);
 if(credentials){const unauth=await fetch(base+'/');assert.equal(unauth.status,401);checks.push({interaction:'Preview unauthenticated 401',pass:true});}
 const axe=[];
 for(const route of ['/','/tyot','/hinnasto','/yhteys']){
  await page.goto(base+route,{waitUntil:'networkidle'});await page.addScriptTag({path:require.resolve('axe-core')});
  const result=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
  axe.push({route,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
 }
 const noJs=await browser.newContext({javaScriptEnabled:false,httpCredentials:credentials,viewport:{width:390,height:844}});
 const noJsPage=await noJs.newPage();await noJsPage.goto(base+'/',{waitUntil:'domcontentloaded'});assert.equal(await noJsPage.locator('h1').isVisible(),true);assert.equal(await noJsPage.getByRole('link',{name:'Tutustu töihimme'}).isVisible(),true);checks.push({interaction:'no-JS content/CTA',pass:true});
 const result={checks,axe,pageErrors:issues,externalRequests:[...new Set(external)]};
 writeFileSync(join(output,'report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({checks:checks.length,axe,issues,externalRequests:[...new Set(external)]},null,2));
 await browser.close();assert.equal(issues.length,0);assert.equal(external.length,0);assert.equal(axe.flatMap(x=>x.violations).length,0);
})().catch(err=>{console.error(err);process.exit(1);});
