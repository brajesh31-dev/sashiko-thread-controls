import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_B} from '../catalog-b.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='48 / 48 controls');await page.waitForFunction(()=>document.querySelector('#target').textContent==='48 implemented / 240 fixed target · 42 previously verified live; Folio H awaits hosted verification');await page.locator('#search').fill('motif phase register');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 48 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='48 / 48 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_B){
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
   case 'sashiko-motif-phase-register':{
    assert.equal(await e.evaluate(x=>x.alignmentDelta),-7);await e.locator('input').press('End');assert.equal(await e.evaluate(x=>x.alignmentDelta),1);await e.locator('.next').press('Enter');await expect({phase:0});assert.equal(await e.locator('.align').isDisabled(),true);await e.locator('.back').click();await expect({phase:19});
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,g=r.querySelector('.moving-pattern'),m=new DOMMatrix(getComputedStyle(g).transform);return Math.abs(m.e-19)<.1});await e.locator('.align').click();await expect({phase:0});assert.equal(await e.evaluate(x=>x.distance),0);break}
   case 'sashiko-hem-allowance-profile':{
    assert.equal(await e.evaluate(x=>x.retainedArea),9125);await e.locator('.d0').press('End');await expect({depths:[20,10,15,5],selected:0});assert.equal(await e.evaluate(x=>x.retainedArea),8750);assert.equal(await e.locator('.retained').getAttribute('points'),'0,0 100,0 100,95 75,95 75,85 50,85 50,90 25,90 25,80 0,80');await e.locator('.d3').press('Home');assert.equal(await e.evaluate(x=>x.retainedArea),8875);break}
   case 'sashiko-thread-color-splice':{
    await e.locator('.split').press('Enter');assert.deepEqual((await val()).segments,[{length:4,tone:'indigo'},{length:4,tone:'indigo'},{length:8,tone:'linen'},{length:8,tone:'ochre'}]);assert.equal(await e.locator('.track button').count(),4);await e.locator('.merge').click();assert.equal((await val()).segments.length,3);await e.locator('.undo').click();assert.equal((await val()).segments.length,4);assert.equal(await e.locator('.undo').isDisabled(),true);
    const target=e.locator('.track button').nth(1);await target.scrollIntoViewIfNeeded();let hit=await target.boundingBox();if(width<=390)await page.touchscreen.tap(hit.x+hit.width/2,hit.y+hit.height/2);else await page.mouse.click(hit.x+hit.width/2,hit.y+hit.height/2);assert.equal((await val()).selected,1);await e.locator('.tone').selectOption('ochre');assert.equal((await val()).segments[1].tone,'ochre');assert.deepEqual(await e.evaluate(x=>x.boundaries),[0,4,8,16,24]);assert.equal(await e.locator('.merge').isDisabled(),true);break}
   case 'sashiko-notch-register-strips':{
    assert.deepEqual(await e.evaluate(x=>x.matchingNotches),[{first:1,second:1,delta:0}]);await set({offset:-5,tolerance:0});assert.deepEqual(await e.evaluate(x=>x.matchingNotches),[{first:0,second:0,delta:0},{first:2,second:2,delta:0},{first:3,second:3,delta:0}]);assert.equal(await e.locator('.notch[data-match=true]').count(),6);await e.locator('.tolerance').press('End');assert.equal((await e.evaluate(x=>x.matchingNotches)).length,4);await e.locator('.offset').press('End');assert.equal((await val()).offset,15);break}
   case 'sashiko-miter-border-sampler':{
    assert.equal(await e.evaluate(x=>x.borderArea),3200);await e.locator('input').press('End');assert.equal(await e.evaluate(x=>x.borderArea),6500);assert.equal(await e.locator('.border').getAttribute('d'),'M0 0H100V80H0Z M25 25H75V55H25Z');let diagonal=await e.locator('.seam').getAttribute('d');await e.locator('select').selectOption('square');assert.notEqual(await e.locator('.seam').getAttribute('d'),diagonal);assert.equal(await e.evaluate(x=>x.innerArea),1500);await e.locator('input').press('Home');assert.equal(await e.evaluate(x=>x.borderArea),0);break}
   case 'sashiko-thread-ply-twist':{
    assert.deepEqual(await e.evaluate(x=>x.crossingPositions.map(n=>+n.toFixed(6))),[25,50,75]);assert.equal(await e.locator('.crossmark circle:visible').count(),3);await e.locator('.turns').press('End');assert.deepEqual(await e.evaluate(x=>x.crossingPositions.map(n=>+n.toFixed(6))),[12.5,25,37.5,50,62.5,75,87.5]);await e.locator('.phase').press('End');assert.equal((await e.evaluate(x=>x.crossingPositions)).length,8);let old=await e.locator('.strand-a').getAttribute('d');await e.locator('select').selectOption('left');assert.notEqual(await e.locator('.strand-a').getAttribute('d'),old);await e.locator('.turns').press('Home');assert.deepEqual(await e.evaluate(x=>x.crossingPositions),[]);assert.equal(await e.locator('.crossmark circle:visible').count(),0);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Sashiko Folio B actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
