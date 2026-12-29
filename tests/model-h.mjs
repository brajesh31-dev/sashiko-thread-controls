// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_H} from '../catalog-h.js';
function load(item){
 let Klass,next=0,timers=new Map();
 class FakeNode{
  options=Array.from({length:6},(_,i)=>({value:String(i),hidden:false,disabled:false}));style={setProperty(){}};value='';hidden=false;checked=false;disabled=false;children=[];dataset={};nodes=new Map();offsetTop=0;clientHeight=100;scrollTop=0;
  setAttribute(){} removeAttribute(){} toggleAttribute(){} focus(){}
  querySelector(s){if(!this.nodes.has(s))this.nodes.set(s,new FakeNode());return this.nodes.get(s)}
  querySelectorAll(){return []} append(...xs){this.children.push(...xs)} replaceChildren(...xs){this.children=xs}
 }
 class Host{isConnected=true;children=[];append(...nodes){this.children.push(...nodes)}attachInternals(){return{setFormValue:v=>{this.saved=v}}}attachShadow(){return this.fakeRoot=new FakeNode()}dispatchEvent(){}}
 class EventStub{constructor(type){this.type=type}}
 vm.runInNewContext(readFileSync('controls/'+item.slug+'/index.js','utf8'),{HTMLElement:Host,Event:EventStub,document:{createElement:()=>new FakeNode(),createTextNode:s=>({textContent:s})},setTimeout:(fn,ms)=>{let id=++next;timers.set(id,{fn,ms});return id},clearTimeout:id=>timers.delete(id),customElements:{define(tag,k){assert.equal(tag,item.slug);Klass=k}}});
 const x=new Klass();x.fakeTimers=timers;x.tick=()=>{const [id,t]=timers.entries().next().value;timers.delete(id);t.fn();return t.ms};return x;
}
const [rect,proj,multi,inv,res,run]=ITEMS_H.map(load),same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
const bits=(mask,n)=>Array.from({length:n},(_,i)=>!!(mask&(1<<i)));
// Independent 2D prefix integral and explicit rectangle enumeration.
for(let pattern=0;pattern<64;pattern++){
 let cells=Array.from({length:16},(_,i)=>((pattern*(i+3)+i*i)%9)-4),p=Array.from({length:5},()=>Array(5).fill(0));
 for(let r=1;r<=4;r++)for(let c=1;c<=4;c++)p[r][c]=cells[(r-1)*4+c-1]+p[r-1][c]+p[r][c-1]-p[r-1][c-1];
 for(let a=0;a<16;a++)for(let b=0;b<16;b++){let lo=Math.min(a>>2,b>>2),hi=Math.max(a>>2,b>>2),l=Math.min(a%4,b%4),h=Math.max(a%4,b%4),want=p[hi+1][h+1]-p[lo][h+1]-p[hi+1][l]+p[lo][l],ids=[];for(let r=lo;r<=hi;r++)for(let c=l;c<=h;c++)ids.push(r*4+c);rect.value={cells,a,b,selected:a,corner:'a'};assert.equal(rect.rectangleSum,want);same(rect.coveredCells,ids);assert.equal(rect.rectangleArea,ids.length);same(JSON.parse(rect.saved),rect.value);checked++}
}
for(let mask=0;mask<65536;mask++){
 let cells=bits(mask,16),rowTargets=Array.from({length:4},(_,i)=>(mask>>i)%5),columnTargets=[4,3,2,1],row=mask%4,column=(mask>>2)%4;
 let rc=[0,0,0,0],cc=[0,0,0,0];cells.forEach((v,i)=>{if(v){rc[Math.floor(i/4)]++;cc[i%4]++}});
 proj.value={cells,rowTargets,columnTargets,row,column};same(proj.rowCounts,rc);same(proj.columnCounts,cc);same(proj.rowDeltas,rc.map((n,i)=>n-rowTargets[i]));same(proj.columnDeltas,cc.map((n,i)=>n-columnTargets[i]));assert.equal(proj.crossingMarked,cells[4*row+column]);same(JSON.parse(proj.saved),proj.value);checked++;
}
const ternary=n=>Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3);
// Independently consume offered token occurrences without relying on counts.
for(let a=0;a<729;a++)for(let j=0;j<17;j++){
 let required=ternary(a),offered=ternary((a*31+j*43)%729),remaining=offered.slice(),miss=[0,0,0],matched=[0,0,0];for(let k of required){let idx=remaining.indexOf(k);if(idx===-1)miss[k]++;else{remaining.splice(idx,1);matched[k]++}}
 multi.value={required,offered,side:'required',selected:j%6};same(multi.overlapCounts,matched);same(multi.missingCounts,miss);same(multi.surplusCounts,[0,1,2].map(k=>remaining.filter(n=>n===k).length));assert.equal(multi.coverage,6-miss.reduce((s,n)=>s+n,0));same(JSON.parse(multi.saved),multi.value);checked++;
}
// Independent inversion count via insertion sort, all ternary sequences; pair witnesses and exchange.
for(let n=0;n<729;n++)for(let rotation=0;rotation<6;rotation++){
 let values=ternary(n),order=Array.from({length:6},(_,i)=>(i+rotation)%6),list=order.map(i=>values[i]),sorted=[],count=0;for(let x of list){let position=sorted.findIndex(y=>y>x);if(position<0)sorted.push(x);else{count+=sorted.length-position;sorted.splice(position,0,x)}}
 inv.value={values,order,selected:0,witness:0};assert.equal(inv.inversionCount,count);let pairs=inv.inversions;assert.equal(pairs.length,count);for(let [a,b] of pairs)assert.ok(a<b&&list[a]>list[b]);let adj=pairs.findIndex(([a,b])=>b===a+1);if(adj>=0){inv.value={...inv.value,witness:adj};assert.ok(inv.exchangeAdjacent());assert.equal(inv.inversionCount,count-1);same(inv.value.values,values)}same(JSON.parse(inv.saved),inv.value);checked++;
}
for(let mask=0;mask<4096;mask++)for(let m=2;m<=6;m++){
 let values=Array.from({length:6},(_,i)=>((mask*(i+7)+i*13)%25)-12),expected=values.map(n=>n-m*Math.floor(n/m)),group=mask%m;res.value={values,modulus:m,selected:mask%6,group};same(res.residues,expected);same(res.selectedGroup,expected.flatMap((n,i)=>n===group?[i]:[]));same(JSON.parse(res.saved),res.value);checked++;
}
for(let mask=0;mask<4096;mask++){
 let cells=bits(mask,12),text=cells.map(Number).join(''),matches=[...text.matchAll(/0+|1+/g)],hist=Array(13).fill(0),want=matches.map(m=>({start:m.index,end:m.index+m[0].length-1,length:m[0].length,tone:m[0][0]==='1'}));for(let r of want)hist[r.length]++;run.value={cells,selected:99};same(run.runs,want);same(run.histogram,hist);same(run.selectedRun,want.at(-1));same(JSON.parse(run.saved),run.value);checked++;
}
for(let e of [rect,proj,multi,inv,res,run]){let v=e.value;e.value=null;same(e.value,v);e.formResetCallback();same(JSON.parse(e.saved),e.value)}
console.log('Sashiko H source-model oracle: '+checked+' actual isolated combinations; browser geometry remains hosted.');
