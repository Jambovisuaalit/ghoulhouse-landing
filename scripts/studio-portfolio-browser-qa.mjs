import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const require = createRequire(resolve(process.env.STUDIO_QA_PREFIX || '.', 'package.json'));
const {chromium}=require('playwright');
const axePath=require.resolve('axe-core/axe.min.js');
const root=resolve('studio-preview-dist');
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2','.txt':'text/plain','.json':'application/json','.webp':'image/webp'};
const server=createServer(async(req,res)=>{
  try {
    let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));
    if(path!==root&&!path.startsWith(root+sep)) throw Error('outside root');
    if((await stat(path)).isDirectory()) path=resolve(path,'index.html');
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(await readFile(path));
  }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')));}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.STUDIO_QA_CHROME || undefined,headless:true,args:['--no-sandbox']});
let checked=0,scans=0;
try {
  const routes=['/studio/','/studio/services/','/studio/about/','/studio/contact/','/studio/work/'];
  for(const width of [320,375,390,430,768,1024,1440,1920]){
    const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
    await context.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
    const page=await context.newPage();
    for(const route of routes){
      const response=await page.goto(origin+route,{waitUntil:'networkidle'});assert.equal(response.status(),200,route);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('h1').count(),1,route);
      assert.equal(await page.locator('form').count(),0,route);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow '+width);
      checked++;
      if(width===390||width===1440){
        await page.addScriptTag({path:axePath});
        const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})));
        assert.deepEqual(violations,[],route+' axe '+width);scans++;
      }
    }
    await page.goto(origin+'/studio/work/',{waitUntil:'networkidle'});
    await page.getByRole('heading',{name:'Valitut työt.'}).waitFor();
    assert.equal(await page.locator('a[href^="/studio/work/"]').count(),0);
    if(width<=900){
      const menu=page.getByRole('button',{name:'Valikko'});
      await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');
      await page.getByRole('dialog').getByRole('link',{name:'Projektit'}).waitFor();
      await page.keyboard.press('Escape');await menu.waitFor();assert.equal(await menu.getAttribute('aria-expanded'),'false');assert.ok(await menu.evaluate(e=>document.activeElement===e));
    }
    assert.equal((await page.goto(origin+'/studio/work/qa-unknown/')).status(),404);
    await context.close();
  }
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const page=await nojs.newPage();await page.goto(origin+'/studio/');
  await page.getByRole('navigation',{name:'Studio-valikko'}).getByRole('link',{name:'Projektit'}).click();
  assert.ok(page.url().includes('/studio/work'));await nojs.close();
  console.log('PASS:',checked,'route/viewport checks;',scans,'axe scans; mobile menu, unknown slug 404, no-JS navigation.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
