import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_H} from '../catalog-h.js';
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
 await page.goto(url+'/');assert.equal(await page.locator('.edition').textContent(),'Folios A–I · cloth study no. 09');await page.waitForFunction(()=>document.querySelector('#count').textContent==='54 / 54 controls');await page.waitForFunction(()=>document.querySelector('#target').textContent==='54 implemented / 240 fixed target · 48 previously verified live; Folio I awaits hosted verification');await page.locator('#search').fill('warp rectangle sum board');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 54 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='54 / 54 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const [ordinal,item] of ITEMS_H.entries()){
  await page.goto(url+'/demos/'+item.slug+'/');assert.equal(await page.locator('.edition').textContent(),'Folio H · '+(43+ordinal));const initialElement=page.locator(item.slug);await initialElement.waitFor();assert.equal(await initialElement.count(),1);await initialElement.evaluate(x=>x.id='primary-control');const e=page.locator('#primary-control');assert.equal(await e.count(),1);
  const val=()=>e.evaluate(x=>x.value),form=()=>page.locator('form').evaluate(f=>new FormData(f).get('sample')),valid=()=>page.locator('form').evaluate(f=>f.checkValidity()),set=v=>e.evaluate((x,v)=>{x.value=v},v),expect=async v=>assert.deepEqual(await val(),v);
  const initial=await val();await e.evaluate((x,tag)=>{let f=document.createElement('fieldset');f.id='companion-field';let c=document.createElement(tag);c.id='companion';f.append(c);x.parentNode.append(f)},item.slug);const companion=page.locator('#companion');assert.equal(await page.locator(item.slug).count(),2);assert.equal(await e.count(),1);assert.equal(await companion.count(),1);assert.deepEqual(await companion.evaluate(x=>x.value),initial);await page.locator('#companion-field').evaluate(x=>x.disabled=true);assert.equal(await companion.evaluate(x=>[...x.shadowRoot.querySelectorAll('button,input,select,textarea')].every(y=>y.disabled)),true);assert.equal(await e.evaluate((x,tag)=>typeof x.matches==='function'&&x.matches(tag)&&!x.matches('div'),item.slug),true);
  await e.evaluate(x=>{x.addEventListener('input',()=>x.dataset.inputs=String(1+Number(x.dataset.inputs||0)));x.addEventListener('change',()=>x.dataset.changes=String(1+Number(x.dataset.changes||0)))});


  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);

  assert.deepEqual(JSON.parse(await form()),initial);
  switch(item.slug){
   case 'sashiko-warp-rectangle-sum-board':{
    assert.equal(await e.evaluate(x=>x.rectangleSum),8);assert.equal(await e.evaluate(x=>x.rectangleArea),4);assert.equal(await e.locator('.cell[data-hit=true]').count(),4);
    const target=e.locator('.c15');await target.scrollIntoViewIfNeeded();let box=await target.boundingBox();if(width<=390)await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);else await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
    assert.equal(await e.evaluate(x=>x.rectangleArea),16);assert.equal((await val()).b,15);let previous=await e.evaluate(x=>x.rectangleSum);await e.locator('.weight').press('End');assert.equal((await val()).cells[15],4);assert.equal(await e.evaluate(x=>x.rectangleSum),previous+3);await page.waitForFunction(()=>{let n=document.querySelector('#primary-control').shadowRoot.querySelector('.c15 img');return Math.abs(new DOMMatrix(getComputedStyle(n).transform).a-.86)<.03});await e.locator('.swap').press('Enter');assert.equal(await e.evaluate(x=>x.rectangleArea),16);assert.equal(await e.evaluate(x=>x.rectangleSum),previous+3);break}
   case 'sashiko-stitch-projection-ledger':{
    assert.deepEqual(await e.evaluate(x=>x.rowCounts),[2,2,1,1]);assert.deepEqual(await e.evaluate(x=>x.columnCounts),[1,2,2,1]);await e.locator('.c2').press('Space');assert.deepEqual(await e.evaluate(x=>x.rowCounts),[3,2,1,1]);assert.deepEqual(await e.evaluate(x=>x.columnCounts),[1,2,3,1]);assert.equal(await e.evaluate(x=>x.crossingMarked),true);await e.locator('.rt').press('End');assert.equal((await val()).rowTargets[0],4);assert.equal(await e.evaluate(x=>x.rowDeltas[0]),-1);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.crosspin').getBoundingClientRect(),b=r.querySelector('.c2').getBoundingClientRect();return Math.abs(a.left+a.width/2-b.left-b.width/2)<4&&Math.abs(a.top+a.height/2-b.top-b.height/2)<4});await e.locator('.clear').click();assert.deepEqual(await e.evaluate(x=>x.rowCounts),[0,0,0,0]);break}
   case 'sashiko-motif-multiset-coverage':{
    assert.equal(await e.evaluate(x=>x.coverage),5);assert.deepEqual(await e.evaluate(x=>x.missingCounts),[1,0,0]);assert.deepEqual(await e.evaluate(x=>x.surplusCounts),[0,1,0]);await e.locator('.o1').press('Space');await e.locator('.symbol').selectOption({value:'0'});assert.equal(await e.evaluate(x=>x.coverage),6);assert.equal(await e.locator('.tile[data-hit=true]').count(),12);await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('#primary-control').shadowRoot.querySelector('.o1 img')).transform).f<0);await e.locator('.o0').click();await e.locator('.symbol').selectOption({value:'2'});assert.equal(await e.evaluate(x=>x.coverage),5);await e.locator('.swap').press('Enter');assert.deepEqual(await e.evaluate(x=>x.missingCounts),[0,0,1]);break}
   case 'sashiko-spool-inversion-witness':{
    let count=await e.evaluate(x=>x.inversionCount);assert.equal(count,9);assert.deepEqual(await e.evaluate(x=>x.selectedPair),[0,1]);assert.equal(await e.locator('.tile[data-hit=true]').count(),2);await e.locator('.exchange').press('Enter');assert.equal(await e.evaluate(x=>x.inversionCount),count-1);assert.deepEqual((await val()).order,[1,0,2,3,4,5]);assert.deepEqual((await val()).values,[4,1,3,1,5,0]);await e.locator('.next').click();assert.ok(await e.evaluate(x=>x.selectedPair[0]<x.selectedPair[1]));await set({values:[1,1,1,1,1,1],order:[0,1,2,3,4,5],selected:0,witness:99});assert.equal(await e.evaluate(x=>x.inversionCount),0);assert.equal(await e.evaluate(x=>x.selectedPair),null);assert.equal(await e.locator('.next').isDisabled(),true);assert.equal(await e.locator('.exchange').isDisabled(),true);break}
   case 'sashiko-thread-residue-rack':{
    assert.deepEqual(await e.evaluate(x=>x.residues),[1,2,0,3,3,3]);assert.deepEqual(await e.evaluate(x=>x.selectedGroup),[0]);await e.locator('.mod').press('Home');assert.equal((await val()).modulus,2);assert.deepEqual(await e.evaluate(x=>x.residues),[1,0,0,1,1,1]);assert.equal(await e.locator('.group option[value="2"]').evaluate(o=>o.disabled&&o.hasAttribute('disabled')&&o.matches(':disabled')),true);await e.locator('.group').selectOption({value:'0'});assert.deepEqual(await e.evaluate(x=>x.selectedGroup),[1,2]);assert.equal(await e.locator('.tile[data-hit=true]').count(),2);await e.locator('.s0').click();await e.locator('.weight').press('Home');assert.equal((await val()).values[0],-12);assert.deepEqual(await e.evaluate(x=>x.selectedGroup),[0,1,2]);await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('#primary-control').shadowRoot.querySelector('.s0 img')).transform).f<0);break}
   case 'sashiko-loom-run-histogram':{
    assert.deepEqual(await e.evaluate(x=>x.runs.map(r=>r.length)),[2,3,1,2,3,1]);let h=await e.evaluate(x=>x.histogram);assert.deepEqual(h.slice(1,4),[2,2,2]);await e.locator('.next').press('Enter');assert.deepEqual(await e.evaluate(x=>x.selectedRun),{start:2,end:4,length:3,tone:false});assert.equal(await e.locator('.tile[data-hit=true]').count(),3);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.pin').getBoundingClientRect(),b=r.querySelector('.s2').getBoundingClientRect(),c=r.querySelector('.s4').getBoundingClientRect();return Math.abs(a.left-b.left)<4&&Math.abs(a.right-c.right)<4});await e.locator('.invert').click();assert.deepEqual(await e.evaluate(x=>x.histogram),h);await e.locator('.s2').press('Space');assert.equal(await e.evaluate(x=>x.runs.reduce((n,r)=>n+r.length,0)),12);await set({cells:Array(12).fill(true),selected:100});assert.equal(await e.evaluate(x=>x.histogram[12]),1);assert.equal(await e.locator('.next').isDisabled(),true);assert.equal(await e.locator('.tile[data-hit=true]').count(),12);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.equal(await valid(),true);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Sashiko Folio H actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
