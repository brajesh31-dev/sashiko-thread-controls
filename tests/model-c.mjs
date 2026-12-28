// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_C} from '../catalog-c.js';
function load(item){
 let Klass,next=0,timers=new Map();
 class FakeNode{
  style={setProperty(){}};value='';hidden=false;checked=false;disabled=false;children=[];dataset={};nodes=new Map();offsetTop=0;clientHeight=100;scrollTop=0;
  setAttribute(){} removeAttribute(){} toggleAttribute(){} focus(){}
  querySelector(s){if(!this.nodes.has(s))this.nodes.set(s,new FakeNode());return this.nodes.get(s)}
  querySelectorAll(){return []} append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=xs}
 }
 class Host{isConnected=true;children=[];append(...nodes){this.children.push(...nodes)}attachInternals(){return{setFormValue:v=>{this.saved=v}}}attachShadow(){return this.fakeRoot=new FakeNode()}dispatchEvent(){}}
 class EventStub{constructor(type){this.type=type}}
 vm.runInNewContext(readFileSync('controls/'+item.slug+'/index.js','utf8'),{HTMLElement:Host,Event:EventStub,document:{createElement:()=>new FakeNode(),createTextNode:s=>({textContent:s})},setTimeout:(fn,ms)=>{let id=++next;timers.set(id,{fn,ms});return id},clearTimeout:id=>timers.delete(id),customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});
 const x=new Klass();x.fakeTimers=timers;x.tick=()=>{const [id,t]=timers.entries().next().value;timers.delete(id);t.fn();return t.ms};return x;
}
const [chart,patch,legend,sampling,nested,float]=ITEMS_C.map(load);const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
const symbols=["A","B","A","C","C","A","B","B","A","C","C","A","B","B","A","C"];for(const mode of ['straight','serpentine'])for(let index=0;index<16;index++){chart.value={mode,index};let cells=[];for(let r=0;r<4;r++){let row=[0,1,2,3];if(mode==='serpentine'&&r%2)row.reverse();cells.push(...row.map(c=>({row:r,col:c,symbol:symbols[r*4+c]})))}same(chart.coordinate,cells[index]);same(chart.traversal,cells.map(x=>x.symbol));same(JSON.parse(chart.saved),chart.value);checked++}
const pts=Array.from({length:9},(_,i)=>({row:Math.floor(i/3),col:i%3})),defects=[0,1,5,6,9,10,14];for(let i=0;i<9;i++)for(let j=0;j<9;j++)for(let k=0;k<9;k++){if(new Set([i,j,k]).size<3)continue;patch.value={anchors:[pts[i],pts[j]],draft:pts[k]};assert.equal(patch.placePatch(),true);let p=[pts[i],pts[j],pts[k]],a=Array.from({length:16},(_,n)=>p.filter(x=>{let r=Math.floor(n/4),c=n%4;return r>=x.row&&r<=x.row+1&&c>=x.col&&c<=x.col+1}).length);same(patch.coverageCounts,a);assert.equal(patch.repairedCount,defects.filter(x=>a[x]>0).length);assert.equal(patch.overlapCount,a.filter(x=>x>1).length);assert.equal(patch.placePatch(),false);assert.equal(patch.removeLastPatch(),true);same(patch.value.anchors,[pts[i],pts[j]]);same(JSON.parse(patch.saved),patch.value);checked++}
const chartSymbols=["A","B","C","A","C","A","B","B","A","C","B","A"];for(const A of ['dash','cross','dot'])for(const B of ['dash','cross','dot'])for(const C of ['dash','cross','dot'])for(const selected of ['A','B','C']){let mapping={A,B,C};legend.value={mapping,selected};let expected=chartSymbols.map(k=>mapping[k]);same(legend.glyphChart,expected);same(legend.glyphCounts,Object.fromEntries(['dash','cross','dot'].map(g=>[g,expected.filter(x=>x===g).length])));same(JSON.parse(legend.saved),legend.value);checked++}
for(let step=1;step<=6;step++)for(let offset=0;offset<step;offset++){let list=Array.from({length:12},(_,i)=>i).filter(i=>i%step===offset);for(let selected=0;selected<list.length;selected++){sampling.value={step,offset,selected};same(sampling.sampledIndices,list);assert.equal(sampling.selectedIndex,list[selected]);same(JSON.parse(sampling.saved),sampling.value);checked++}}
for(let first=1;first<=3;first++)for(let second=1;second<=3;second++)for(let outer=1;outer<=3;outer++){nested.value={first,second,outer};let a=[];for(let n=0;n<outer;n++){for(let i=0;i<first;i++)a.push('A','B');for(let i=0;i<second;i++)a.push('C')}same(nested.expanded,a);assert.equal(nested.blockLength,a.length/outer);same(JSON.parse(nested.saved),nested.value);checked++}
for(const axis of ['row','column'])for(let line=0;line<(axis==='row'?4:6);line++){let length=axis==='row'?6:4;for(let bits=0;bits<2**length;bits++)for(let threshold=1;threshold<=6;threshold++){let ids=Array.from({length},(_,i)=>axis==='row'?line*6+i:i*6+line),cells=Array(24).fill(false);ids.forEach((n,i)=>cells[n]=!!(bits&(1<<i)));float.value={cells,axis,line,threshold};let seq=ids.map(i=>cells[i]),runs=[],start=0;while(start<seq.length){let end=start;while(end+1<seq.length&&seq[end+1]===seq[start])end++;runs.push({tone:seq[start],start,end,length:end-start+1});start=end+1}same(float.lineCells,ids);same(float.runs,runs);let max=Math.max(...runs.map(r=>r.length));assert.equal(float.longestRun,max);same(float.longestTies,runs.filter(r=>r.length===max));same(float.flaggedRuns,runs.filter(r=>r.length>threshold));same(JSON.parse(float.saved),float.value);checked++}}
let before=float.value;assert.equal(float.toggleCell(0),true);assert.equal(float.value.cells[0],!before.cells[0]);assert.equal(float.toggleCell(0),true);same(float.value,before);
for(let x of [chart,patch,legend,sampling,nested,float]){let p=JSON.stringify(x.value);x.value=null;assert.equal(JSON.stringify(x.value),p);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Sashiko C source-model oracle:',checked,'actual isolated combinations; browser geometry remains hosted.');
