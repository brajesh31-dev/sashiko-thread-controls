// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_F} from '../catalog-f.js';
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
const [boundary,suffix,rotation,orbit,palette,exchange]=ITEMS_F.map(load),same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
// Independent boundary oracle cancels identical undirected unit edges.
for(let mask=0;mask<65536;mask++){let cells=Array.from({length:16},(_,i)=>!!(mask&(1<<i))),edges=new Map(),area=0;for(let i=0;i<16;i++)if(cells[i]){area++;let x=i%4,y=i>>2;let corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]];for(let k=0;k<4;k++){let key=[corners[k].join(','),corners[(k+1)%4].join(',')].sort().join('/');if(edges.has(key))edges.delete(key);else edges.set(key,{cell:i,side:['top','right','bottom','left'][k]})}}let expected=[...edges.values()].sort((a,b)=>a.cell-b.cell||['top','right','bottom','left'].indexOf(a.side)-['top','right','bottom','left'].indexOf(b.side));boundary.value={cells};assert.equal(boundary.perimeter,edges.size);assert.equal(boundary.area,area);same(boundary.boundaryEdges,expected);same(JSON.parse(boundary.saved),boundary.value);checked++}
// Explicit token matching: process late request first, consume eligible remaining capacity units.
function verifySuffix(capacities,requests,selected){suffix.value={capacities,requests,selected};let a=capacities.map((_,i)=>capacities.slice(i).reduce((a,b)=>a+b,0)-requests.slice(i).reduce((a,b)=>a+b,0));same(suffix.suffixSlack,a);assert.equal(suffix.minimumSlack,Math.min(...a));same(suffix.constrainedSuffixes,a.flatMap((v,i)=>v===Math.min(...a)?[i]:[]));let supply=capacities.flatMap((n,i)=>Array(n).fill(i)),unmet=Array(6).fill(0);for(let i=5;i>=0;i--)for(let k=0;k<requests[i];k++){let j=supply.findIndex(n=>n>=i);if(j<0)unmet[i]++;else supply.splice(j,1)}same(suffix.unmetBySlot,unmet);assert.equal(suffix.totalUnmet,unmet.reduce((a,b)=>a+b,0));assert.equal(suffix.feasible,unmet.every(n=>n===0));same(JSON.parse(suffix.saved),suffix.value);checked++}
for(let a=0;a<64;a++)for(let b=0;b<64;b++)verifySuffix(Array.from({length:6},(_,i)=>(a>>i)&1),Array.from({length:6},(_,i)=>(b>>i)&1),(a+b)%6);
for(let k=0;k<2048;k++){let a=Array.from({length:6},(_,i)=>((k*(17+i*13)+i*91)>>>i)%7),b=Array.from({length:6},(_,i)=>((k*(43+i*7)+i*31)>>>(i%3))%7);verifySuffix(a,b,k%6)}
// Enumerate ternary sequences; sort strings independently for minimal cyclic representation.
for(let n=0;n<729;n++){let t=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3),word=t.join(''),rot=Array.from({length:6},(_,i)=>(word+word).substring(i,i+6)),min=[...rot].sort()[0];for(let offset=0;offset<6;offset++){rotation.value={tokens:t,offset,selected:(n+offset)%6};same(rotation.rotations,rot.map(x=>x.split('').map(Number)));same(rotation.canonicalRotation,min.split('').map(Number));same(rotation.canonicalOffsets,rot.flatMap((x,i)=>x===min?[i]:[]));same(rotation.selectedRotation,rot[offset].split('').map(Number));assert.equal(rotation.isCanonical,rot[offset]===min);same(JSON.parse(rotation.saved),rotation.value);checked++}}
// Independent union-find over graph of fixed rotation permutation.
function partitions(cells,turn){let p=Array.from({length:16},(_,i)=>i);const find=i=>p[i]===i?i:find(p[i]);for(let i=0;i<16;i++){let r=i>>2,c=i%4,next=turn===1?c*4+3-r:(3-r)*4+3-c;let x=find(i),y=find(next);if(x!==y)p[Math.max(x,y)]=Math.min(x,y)}let q=new Map();for(let i=0;i<16;i++){let k=find(i);if(!q.has(k))q.set(k,[]);q.get(k).push(i)}return [...q.values()].sort((a,b)=>a[0]-b[0]).map((g,i)=>({label:i+1,cells:g,uniform:new Set(g.map(k=>cells[k])).size===1}))}
let masks=new Set([...Array.from({length:4096},(_,i)=>i),65535,0x5555,0x8421,0x6996]);for(let k=0;k<512;k++)masks.add((k*1033+35891)&65535);
for(let mask of masks)for(let turn of [1,2]){let cells=Array.from({length:16},(_,i)=>!!(mask&(1<<i))),selected=(mask+turn)%16;orbit.value={cells,turn,selected,mode:'inspect'};let expected=partitions(cells,turn);same(orbit.orbits,expected);same(orbit.selectedOrbit,expected.find(g=>g.cells.includes(selected)));assert.equal(orbit.uniformCount,expected.filter(g=>g.uniform).length);same(JSON.parse(orbit.saved),orbit.value);checked++}
// Exhaustive ordered cutpoints with direct interval predicates.
const samples=[0,12,24,36,48,60,72,84,100];
for(let low=0;low<100;low++)for(let high=low+1;high<=100;high++){let selected=(low+high)%9;palette.value={low,high,selected};let a=samples.map(x=>Number(x>=low)+Number(x>=high));same(palette.classes,a);same(palette.classCounts,[samples.filter(x=>x<low).length,samples.filter(x=>low<=x&&x<high).length,samples.filter(x=>high<=x).length]);assert.equal(palette.selectedClass,a[selected]);same(JSON.parse(palette.saved),palette.value);checked++}
// Every conserved allocation and ordered bin pair; boundary request sizes, rejection and undo exact.
for(let a=0;a<=12;a++)for(let b=0;b<=12-a;b++)for(let c=0;c<=12-a-b;c++){let bins=[a,b,c,12-a-b-c];for(let source=0;source<4;source++)for(let destination=0;destination<4;destination++)if(source!==destination){for(let amount of new Set([1,Math.max(1,bins[source]),Math.min(12,bins[source]+1),12])){let v={bins,source,destination,amount};exchange.value=v;assert.equal(exchange.total,12);assert.equal(exchange.canTransfer,amount<=bins[source]);let q=exchange.transferSelected();assert.equal(q,amount<=bins[source]);if(q){let expected=[...bins];expected[source]-=amount;expected[destination]+=amount;same(exchange.value.bins,expected);assert.equal(exchange.total,12);assert.equal(exchange.canUndo,true);assert.equal(exchange.undoTransfer(),true);same(exchange.value,v)}else{same(exchange.value,v);assert.match(exchange.lastResult,/Rejected/);assert.equal(exchange.canUndo,false)}same(JSON.parse(exchange.saved),exchange.value);checked++}}}
for(let x of [boundary,suffix,rotation,orbit,palette,exchange]){let before=x.value;x.value=null;same(x.value,before);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Sashiko F source-model oracle:',checked,'actual isolated combinations; browser geometry remains hosted.');
