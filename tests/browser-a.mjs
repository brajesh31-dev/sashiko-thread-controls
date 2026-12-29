import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_A} from '../catalog-a.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('.'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{const raw=new URL(req.url,'http://localhost').pathname,p=resolve(root,'.'+raw+(raw.endsWith('/')?'index.html':''));if(relative(root,p).startsWith('..')){res.writeHead(403);res.end();return}const bytes=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(bytes)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port,width=Number(process.env.SASHIKO_WIDTH||930),motion=process.env.SASHIKO_MOTION||'no-preference';let browser;const passed=[];
try{
 const executablePath=process.env.CHROMIUM_PATH;if(!executablePath)throw Error('Existing authorized Chrome executable required; no installer.');
 browser=await chromium.launch({headless:true,executablePath});
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:motion,hasTouch:width<=390}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='42 / 42 controls');await page.locator('#search').fill('running stitch seam');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 42 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='42 / 42 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_A){
  await page.goto(url+'/demos/'+item.slug+'/');const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'sashiko-running-stitch-seam':{
    assert.equal(await e.evaluate(x=>x.coverage),64);await e.locator('.length').press('End');assert.equal(await e.evaluate(x=>x.coverage),75);await e.locator('.gap').press('End');assert.equal(await e.evaluate(x=>x.coverage),60);await expect({length:15,gap:12});
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot;return getComputedStyle(r.querySelector('line')).strokeDasharray==='15px, 12px'});assert.ok(await e.locator('.needle').evaluate(x=>x.complete&&x.naturalWidth>0));break}
   case 'sashiko-pleat-fold-rack':{
    assert.equal(await e.evaluate(x=>x.remaining),48);assert.equal(await e.locator('.fold:visible').count(),3);await e.locator('.count').press('End');await e.locator('.depth').press('End');assert.equal(await e.evaluate(x=>x.remaining),12);assert.equal(await e.locator('.fold:visible').count(),6);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot;return Math.abs(r.querySelector('.strip').getBoundingClientRect().width/r.querySelector('.stage').getBoundingClientRect().width-.16)<.015});await e.locator('.depth').press('Home');assert.equal(await e.evaluate(x=>x.remaining),48);break}
   case 'sashiko-weave-interlacer':{
    assert.deepEqual(await e.evaluate(x=>x.matrix),[[true,false,true,false],[false,true,false,true],[true,false,true,false],[false,true,false,true]]);
    await e.locator('select').selectOption('basket');assert.deepEqual(await e.evaluate(x=>x.matrix),[[true,true,false,false],[true,true,false,false],[false,false,true,true],[false,false,true,true]]);assert.equal(await e.locator('.c0').getAttribute('data-warp'),'true');assert.deepEqual(await e.locator('.c0').evaluate(x=>[getComputedStyle(x.querySelector('.warp')).zIndex,getComputedStyle(x.querySelector('.weft')).zIndex]),['2','1']);await e.locator('input').press('End');assert.equal(await e.locator('.c0').getAttribute('data-warp'),'false');assert.deepEqual(await e.locator('.c0').evaluate(x=>[getComputedStyle(x.querySelector('.warp')).zIndex,getComputedStyle(x.querySelector('.weft')).zIndex]),['1','2']);break}
   case 'sashiko-button-spacing-placket':{
    assert.equal(await e.locator('.token:visible').count(),4);await e.locator('.count').press('End');await e.locator('.inset').press('End');assert.deepEqual(await e.evaluate(x=>x.positions),[25,35,45,55,65,75]);assert.equal(await e.locator('.token:visible').count(),6);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,p=r.querySelector('.placket').getBoundingClientRect(),a=r.querySelector('.b0').getBoundingClientRect(),b=r.querySelector('.b5').getBoundingClientRect();return Math.abs((a.top+a.height/2-p.top)/p.height-.25)<.02&&Math.abs((b.top+b.height/2-p.top)/p.height-.75)<.02});await e.locator('.count').press('Home');assert.equal(await e.locator('.token:visible').count(),2);break}
   case 'sashiko-embroidery-hoop-path':{
    assert.deepEqual(await val(),{path:[0,2,4],closed:false});const native=await e.evaluate(x=>{const span=document.createElement('span');span.textContent='native child';const before=JSON.stringify(x.value);const result=x.append(span,'native literal');const ok=result===undefined&&x.lastChild?.nodeType===Node.TEXT_NODE&&x.lastChild.textContent==='native literal'&&span.parentNode===x&&JSON.stringify(x.value)===before&&typeof x.appendEyelet==='function'&&x.append===HTMLElement.prototype.append;span.remove();x.lastChild.remove();return ok});assert.equal(native,true);const target=e.locator('.e1');await target.scrollIntoViewIfNeeded();let hit=await target.boundingBox();if(width<=390)await page.touchscreen.tap(hit.x+hit.width/2,hit.y+hit.height/2);else await page.mouse.click(hit.x+hit.width/2,hit.y+hit.height/2);await expect({path:[0,2,4,1],closed:false});assert.equal(await e.locator('.thread').getAttribute('points'),'50,24 81,55 50,86 72,33');await e.locator('.close').check();await expect({path:[0,2,4,1],closed:true});assert.equal(await e.locator('.thread').getAttribute('points'),'50,24 81,55 50,86 72,33 50,24');assert.equal(await e.locator('.e3').isDisabled(),true);await e.locator('.undo').press('Enter');await expect({path:[0,2,4,1],closed:false});await e.locator('.undo').click();await expect({path:[0,2,4],closed:false});break}
   case 'sashiko-spool-winder':{
    await e.locator('.wind').press('Enter');await expect({turns:1});await e.locator('input').press('End');assert.equal(await e.evaluate(x=>x.fullLayers),4);assert.equal(await e.locator('.wind').isDisabled(),true);await e.locator('.unwind').click();await expect({turns:47});assert.equal(await e.evaluate(x=>x.fullLayers),3);assert.equal(await e.evaluate(x=>x.remainder),11);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,m=new DOMMatrix(getComputedStyle(r.querySelector('.spool')).transform);return Math.abs(m.a-Math.cos(Math.PI/6))<.03&&Math.abs(m.b+.5)<.03});await e.locator('input').press('Home');assert.equal(await e.locator('.unwind').isDisabled(),true);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Sashiko Folio A actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
