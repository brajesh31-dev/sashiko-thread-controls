import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,relative,extname} from 'node:path';
import {createRequire} from 'node:module';
import {ITEMS_D} from '../catalog-d.js';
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
 await page.goto(url+'/');await page.waitForFunction(()=>document.querySelector('#count').textContent==='42 / 42 controls');await page.waitForFunction(()=>document.querySelector('#target').textContent==='42 implemented / 240 fixed target · 36 previously verified live; Folio G awaits hosted verification');await page.locator('#search').fill('corner stitch register');await page.waitForFunction(()=>document.querySelector('#count').textContent==='1 / 42 controls');await page.locator('#search').fill('');await page.waitForFunction(()=>document.querySelector('#count').textContent==='42 / 42 controls');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 for(const item of ITEMS_D){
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
   case 'sashiko-corner-stitch-register':{
    assert.equal((await e.evaluate(x=>x.perimeterPoints)).length,14);await e.locator('.horizontal').press('Home');await e.locator('.vertical').press('Home');assert.equal((await e.evaluate(x=>x.perimeterPoints)).length,8);assert.equal(await e.locator('.node:visible').count(),8);await e.locator('.index').press('End');await expect({horizontal:2,vertical:2,index:7});assert.deepEqual(await e.evaluate(x=>x.selectedPoint),{x:0,y:50,edge:'left'});assert.equal(await e.locator('.next').isDisabled(),true);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,f=r.querySelector('.proof').getBoundingClientRect(),m=r.querySelector('.pin'),c=r.querySelector('.n7').getBoundingClientRect(),cs=getComputedStyle(m);return Math.abs(parseFloat(cs.left)-(c.left+c.width/2-f.left))<2&&Math.abs(parseFloat(cs.top)-(c.top+c.height/2-f.top))<2});await e.locator('.horizontal').press('End');assert.equal((await e.evaluate(x=>x.perimeterPoints)).length,20);break}
   case 'sashiko-patch-edge-match-tray':{
    assert.equal(await e.evaluate(x=>x.matchCount),4);await e.locator('.cw').press('Enter');assert.equal(await e.evaluate(x=>x.matchCount),2);assert.deepEqual(await e.evaluate(x=>x.edgeSignatures[0]),[0,0,1,2]);await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,m=new DOMMatrix(getComputedStyle(r.querySelector('.t0 img')).transform);return Math.abs(m.a)<.03&&Math.abs(m.b-1)<.03});await e.locator('.ccw').click();assert.equal(await e.evaluate(x=>x.matchCount),4);await e.locator('select').selectOption({value:'3'});await e.locator('.cw').click();assert.equal(await e.evaluate(x=>x.matchCount),3);assert.equal(await e.locator('.t3').getAttribute('aria-pressed'),'true');break}
   case 'sashiko-block-majority-proof':{
    await set({cells:Array(36).fill(false),tie:false,block:0});await e.locator('.i0').press('Space');await e.locator('.i1').click();assert.equal(await e.evaluate(x=>x.blocks[0].count),2);assert.equal(await e.evaluate(x=>x.tieCount),1);assert.equal(await e.locator('.o0').getAttribute('data-tone'),'false');await e.locator('select').selectOption({value:'true'});assert.equal(await e.locator('.o0').getAttribute('data-tone'),'true');await e.locator('.o4').press('Enter');assert.equal((await val()).block,4);
    await page.waitForFunction(()=>{let r=document.querySelector('#primary-control').shadowRoot,a=r.querySelector('.left').getBoundingClientRect(),b=r.querySelector('.frame').getBoundingClientRect();return Math.abs((b.left-a.left)/a.width-1/3)<.02&&Math.abs((b.top-a.top)/a.height-1/3)<.02});break}
   case 'sashiko-parity-chart-proof':{
    await e.locator('.zero').click();assert.equal(await e.evaluate(x=>x.candidate),null);await e.locator('.preset').press('Enter');assert.deepEqual(await e.evaluate(x=>x.candidate),{row:1,col:1});assert.equal(await e.locator('.frow1').textContent(),'O');assert.equal(await e.locator('.fcol1').textContent(),'O');assert.equal(await e.locator('.cursor').isVisible(),true);await e.locator('.c5').click();assert.equal(await e.evaluate(x=>x.candidate),null);assert.equal(await e.locator('.cursor').isVisible(),false);await e.locator('.c0').press('Space');await e.locator('.c1').press('Space');assert.deepEqual(await e.evaluate(x=>x.oddRows),[]);assert.deepEqual(await e.evaluate(x=>x.oddColumns),[0,1]);assert.equal(await e.evaluate(x=>x.candidate),null);break}
   case 'sashiko-motif-period-finder':{
    assert.equal(await e.evaluate(x=>x.period),3);assert.equal(await e.locator('.cell[data-start=true]').count(),4);let target=e.locator('.c0');await target.scrollIntoViewIfNeeded();let hit=await target.boundingBox();if(width<=390)await page.touchscreen.tap(hit.x+hit.width/2,hit.y+hit.height/2);else await page.mouse.click(hit.x+hit.width/2,hit.y+hit.height/2);assert.equal(await e.evaluate(x=>x.period),12);await e.locator('.c0').press('Space');assert.equal(await e.evaluate(x=>x.period),3);await e.locator('.repeat').click();assert.equal(await e.evaluate(x=>x.period),2);assert.equal(await e.evaluate(x=>x.repeats),6);await e.locator('.constant').click();assert.equal(await e.evaluate(x=>x.period),1);break}
   case 'sashiko-defect-region-inspector':{
    assert.deepEqual(await e.evaluate(x=>x.largestTies),[1,2]);assert.deepEqual((await e.evaluate(x=>x.regions)).map(g=>g.size),[3,3,1]);await e.locator('select').selectOption({value:'1'});assert.equal(await e.evaluate(x=>x.selectedRegion.label),2);await e.locator('.c6').press('Space');assert.deepEqual((await e.evaluate(x=>x.regions)).map(g=>g.size),[7,1]);await e.locator('.clear').click();assert.deepEqual(await e.evaluate(x=>x.regions),[]);assert.equal(await e.locator('.ring').isVisible(),false);await e.locator('.c0').click();await e.locator('.c5').click();assert.deepEqual((await e.evaluate(x=>x.regions)).map(g=>g.size),[1,1]);await e.locator('.c1').click();assert.deepEqual((await e.evaluate(x=>x.regions)).map(g=>g.cells),[[0,1,5]]);assert.equal(await e.locator('.chart button[data-selected=true]').count(),3);assert.equal(await e.locator('.ring').isVisible(),true);break}
  }
  assert.deepEqual(JSON.parse(await form()),await val());assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.ok(await e.evaluate(x=>Number(x.dataset.inputs||0)+Number(x.dataset.changes||0)>0));assert.equal(await e.evaluate(x=>x.matches(x.tagName)),true);
  await page.locator('form').evaluate(f=>f.reset());await expect(initial);assert.deepEqual(await companion.evaluate(x=>x.value),initial);assert.equal(await page.locator(item.slug).count(),2);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(motion==='reduce')assert.equal(await e.evaluate(x=>[...x.shadowRoot.querySelectorAll('*')].every(n=>getComputedStyle(n).transitionDuration.split(',').every(v=>parseFloat(v)===0)&&getComputedStyle(n).animationDuration.split(',').every(v=>parseFloat(v)===0))),true);
  assert.deepEqual(errors,[]);passed.push(item.slug);
 }
 console.log('Sashiko Folio D actual native gate',width,motion,passed);
 await context.close();
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
