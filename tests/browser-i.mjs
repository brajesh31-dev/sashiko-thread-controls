import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_I} from '../catalog-i.js';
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
 await page.goto(url+'/');assert.equal(await page.locator('.edition').textContent(),'Folios A–I · cloth study no. 09');await page.waitForFunction(()=>document.querySelector('#count').textContent==='54 / 54 controls');await page.waitForFunction(()=>document.querySelector('#target').textContent==='54 implemented / 240 fixed target · 48 previously verified live; Folio I awaits hosted verification');await page.locator('#search').fill('loom missing-link certificate');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 54 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='54 / 54 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const [ordinal,item] of ITEMS_I.entries()){
  await page.goto(url+'/demos/'+item.slug+'/');assert.equal(await page.locator('.edition').textContent(),'Folio I · '+(49+ordinal));const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'sashiko-loom-missing-link-certificate':{
    assert.equal(await e.evaluate(x=>x.hasTrail),true);assert.equal(await e.evaluate(x=>x.activeCount),6);assert.deepEqual(await e.evaluate(x=>x.degreeBalance),[0,0,0]);assert.deepEqual(await e.evaluate(x=>x.trail),[0,1,5,2,3,4]);assert.equal(await e.locator('.tile[data-hit=true]').count(),6);
    const target=e.locator('.s1');await target.scrollIntoViewIfNeeded();let box=await target.boundingBox();if(width<=390)await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);else await page.mouse.click(box.x+box.width/2,box.y+box.height/2);assert.equal((await val()).selected,1);
    await e.locator('.toggle').press('Space');assert.equal(await e.evaluate(x=>x.activeCount),5);assert.deepEqual(await e.evaluate(x=>x.degreeBalance),[0,-1,1]);assert.equal(await e.evaluate(x=>x.hasTrail),true);
    await set({arcs:[[0,0],[2,2],[0,0],[0,0],[0,0],[0,0]],enabled:[true,true,false,false,false,false],selected:1});assert.equal(await e.evaluate(x=>x.hasTrail),false);assert.equal(await e.locator('.receipt').textContent(),'No complete trail');await e.locator('.toggle').click();assert.deepEqual(await e.evaluate(x=>x.trail),[0]);break}
   case 'sashiko-weft-coverage-depth':{
    assert.deepEqual(await e.evaluate(x=>x.depth),[1,2,3,2,2,1,2,1]);assert.equal(await e.evaluate(x=>x.maximumDepth),3);assert.deepEqual(await e.evaluate(x=>x.maximumUnits),[2]);assert.equal(await e.evaluate(x=>x.inspectedDepth),3);
    await e.locator('.end').press('End');assert.deepEqual((await val()).bands[0],[0,8]);assert.equal(await e.evaluate(x=>x.depth[7]),2);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.l0 img').getBoundingClientRect(),b=r.querySelector('.l0').getBoundingClientRect();return Math.abs(a.width-b.width)<3});
    await e.locator('.start').press('End');assert.deepEqual((await val()).bands[0],[8,8]);assert.equal(await e.locator('.l0 img').isVisible(),false);await e.locator('.unit').press('End');assert.equal(await e.evaluate(x=>x.inspectedDepth),1);break}
   case 'sashiko-thread-weighted-quantile':{
    assert.equal(await e.evaluate(x=>x.totalWeight),8);assert.equal(await e.evaluate(x=>x.threshold),4);assert.equal(await e.evaluate(x=>x.quantileIndex),3);await e.locator('.pct').press('Home');assert.equal(await e.evaluate(x=>x.quantileIndex),0);await e.locator('.pct').press('End');assert.equal(await e.evaluate(x=>x.quantileIndex),5);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.pin').getBoundingClientRect(),b=r.querySelector('.s5').getBoundingClientRect();return Math.abs(a.left+a.width/2-b.left-b.width/2)<3});await e.locator('.clear').click();assert.equal(await e.evaluate(x=>x.quantileIndex),null);assert.equal(await e.locator('.pin').isVisible(),false);await e.locator('.s2').press('Space');await e.locator('.weight').press('End');assert.equal(await e.evaluate(x=>x.totalWeight),6);assert.equal(await e.evaluate(x=>x.quantileIndex),2);break}
   case 'sashiko-stitch-prefix-failure-board':{
    assert.deepEqual(await e.evaluate(x=>x.failureLengths),[0,0,1,2,3,0,1,2]);assert.equal(await e.evaluate(x=>x.selectedBorder),3);assert.deepEqual(await e.evaluate(x=>x.failureChain),[3,1]);assert.equal(await e.locator('.tile[data-suffix=true]').count(),3);
    await e.locator('.next').press('Enter');assert.equal(await e.evaluate(x=>x.selectedBorder),0);assert.equal(await e.locator('.pin').isVisible(),false);await e.locator('.sym').selectOption({value:'1'});assert.equal(await e.evaluate(x=>x.selectedBorder),4);assert.deepEqual(await e.evaluate(x=>x.failureChain),[4,2]);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.pin').getBoundingClientRect(),b=r.querySelector('.s2').getBoundingClientRect(),c=r.querySelector('.s5').getBoundingClientRect();return Math.abs(a.left-b.left)<4&&Math.abs(a.right-c.right)<4});break}
   case 'sashiko-motif-subsequence-counter':{
    assert.equal(await e.evaluate(x=>x.subsequenceCount),4);assert.deepEqual(await e.evaluate(x=>x.selectedWitness),[0,1,3]);await e.locator('.next').press('Enter');assert.deepEqual(await e.evaluate(x=>x.selectedWitness),[0,1,6]);assert.equal(await e.locator('.tile[data-hit=true]').count(),3);await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('#primary-control').shadowRoot.querySelector('.s6 img')).transform).f<0);
    await set({source:Array(8).fill(0),pattern:Array(3).fill(0),side:'source',selected:0,witness:100});assert.equal(await e.evaluate(x=>x.subsequenceCount),56);assert.deepEqual(await e.evaluate(x=>x.selectedWitness),[5,6,7]);assert.equal(await e.locator('.next').isDisabled(),true);await e.locator('.p0').click();await e.locator('.sym').selectOption({value:'1'});assert.equal(await e.evaluate(x=>x.subsequenceCount),0);assert.equal(await e.locator('.next').isDisabled(),true);break}
   case 'sashiko-selvedge-balance-marker':{
    assert.deepEqual(await e.evaluate(x=>x.equalCuts),[1,3,5]);assert.equal(await e.evaluate(x=>x.difference),0);await e.locator('.k2').press('Space');assert.equal(await e.evaluate(x=>x.difference),-2);await e.locator('.clear').click();assert.deepEqual(await e.evaluate(x=>x.equalCuts),[1,2,3,4,5]);assert.equal(await e.locator('.cuts button[data-equal=true]').count(),5);await e.locator('.s0').click();await e.locator('.value').press('End');assert.deepEqual(await e.evaluate(x=>x.equalCuts),[]);assert.equal(await e.evaluate(x=>x.difference),4);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.pin').getBoundingClientRect(),b=r.querySelector('.s1').getBoundingClientRect(),c=r.querySelector('.s2').getBoundingClientRect();return Math.abs(a.left+a.width/2-(b.right+c.left)/2)<4});break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.equal(await valid(),true);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Sashiko Folio I actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
