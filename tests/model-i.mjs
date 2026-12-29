// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_I} from '../catalog-i.js';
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
const [loom,depth,quant,prefix,sub,balance]=ITEMS_I.map(load),same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
// Independent Euler criterion on enabled directed multigraph and exact lexical certificate by permutation.
function permutations(a){if(a.length===0)return [[]];return a.flatMap((k,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[k,...p]))}
const permutationsByMask=Array.from({length:64},(_,m)=>permutations(Array.from({length:6},(_,i)=>i).filter(i=>m&(1<<i))));
for(let n=0;n<6561;n++){
 let arcs=Array.from({length:6},(_,i)=>{let x=i<4?Math.floor(n/9**i)%9:(n*(i+3)+i)%9;return [x%3,Math.floor(x/3)]}),mask=n%64,enabled=Array.from({length:6},(_,i)=>!!(mask&(1<<i))),active=arcs.filter((_,i)=>enabled[i]),deg=[0,0,0],nodes=new Set(active.flat()),seen=new Set();for(let [a,b]of active) {deg[a]++;deg[b]--}if(nodes.size){seen.add(nodes.values().next().value);for(let k=0;k<3;k++)for(let [a,b]of active)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b)}}
 let sorted=deg.slice().sort((a,b)=>a-b).join(','),exists=seen.size===nodes.size&&['0,0,0','-1,0,1'].includes(sorted),want=permutationsByMask[mask].find(w=>w.every((i,j)=>j===0||arcs[w[j-1]][1]===arcs[i][0]))??null;
 assert.equal(exists,want!==null);loom.value={arcs,enabled,selected:n%6};assert.equal(loom.hasTrail,exists);same(loom.degreeBalance,deg);same(loom.trail,want);same(JSON.parse(loom.saved),loom.value);checked++;
}
const allBands=[];for(let i=0;i<=8;i++)for(let j=i;j<=8;j++)allBands.push([i,j]);
for(let n=0;n<16384;n++){
 let bands=Array.from({length:6},(_,i)=>allBands[((n*(i*11+1)+i*17)>>>0)%45]),delta=Array(9).fill(0);for(let[a,b]of bands){delta[a]++;delta[b]--}let p=0,want=delta.slice(0,8).map(v=>(p+=v)),hist=Array(7).fill(0);want.forEach(x=>hist[x]++);depth.value={bands,selected:n%6,unit:n%8};same(depth.depth,want);same(depth.depthHistogram,hist);assert.equal(depth.maximumDepth,Math.max(...want));same(depth.maximumUnits,want.flatMap((x,i)=>x===Math.max(...want)?[i]:[]));assert.equal(depth.inspectedDepth,want[n%8]);same(JSON.parse(depth.saved),depth.value);checked++;
}
for(let n=0;n<4096;n++)for(let percentile of [0,1,25,50,75,99,100]){
 let weights=Array.from({length:6},(_,i)=>Math.floor(n/4**i)%4),expanded=weights.flatMap((w,i)=>Array(w).fill(i)),rank=expanded.length?Math.max(1,Math.ceil(expanded.length*percentile/100)):null;
 quant.value={weights,selected:n%6,percentile};assert.equal(quant.totalWeight,expanded.length);assert.equal(quant.threshold,rank);assert.equal(quant.quantileIndex,rank===null?null:expanded[rank-1]);same(JSON.parse(quant.saved),quant.value);checked++;
}
const ternary=(n,k)=>Array.from({length:k},(_,i)=>Math.floor(n/3**i)%3);
for(let n=0;n<6561;n++){
 let tokens=ternary(n,8),s=tokens.join(''),want=[];for(let i=0;i<8;i++){let p=s.slice(0,i+1),longest=0;for(let k=1;k<p.length;k++)if(p.slice(0,k)===p.slice(-k))longest=k;want.push(longest)}let selected=n%8;
 prefix.value={tokens,selected};same(prefix.failureLengths,want);assert.equal(prefix.selectedBorder,want[selected]);let w=want[selected],chain=[];while(w){chain.push(w);w=want[w-1]}same(prefix.failureChain,chain);same(JSON.parse(prefix.saved),prefix.value);checked++;
}
for(let n=0;n<6561;n++)for(let r of [0,5,13,26]){
 let source=ternary(n,8),pattern=ternary(r,3),want=[];for(let mask=0;mask<256;mask++){let ids=Array.from({length:8},(_,i)=>i).filter(i=>mask&(1<<i));if(ids.length===3&&ids.map(i=>source[i]).join('')===pattern.join(''))want.push(ids)}want.sort((a,b)=>a.join('').localeCompare(b.join('')));
 sub.value={source,pattern,side:'source',selected:n%8,witness:n%59};assert.equal(sub.subsequenceCount,want.length);same(sub.witnesses,want);same(sub.selectedWitness,want[Math.min(n%59,Math.max(0,want.length-1))]??null);same(JSON.parse(sub.saved),sub.value);checked++;
}
for(let n=0;n<15625;n++){
 let values=Array.from({length:6},(_,i)=>Math.floor(n/5**i)%5-2),cut=n%5+1,p=[],s=[];for(let i=1;i<6;i++){p.push(values.slice(0,i).reduce((a,b)=>a+b,0));s.push(values.slice(i).reduce((a,b)=>a+b,0))}
 balance.value={values,selected:n%6,cut};same(balance.prefixTotals,p);same(balance.suffixTotals,s);same(balance.equalCuts,p.flatMap((x,i)=>x===s[i]?[i+1]:[]));assert.equal(balance.difference,p[cut-1]-s[cut-1]);same(JSON.parse(balance.saved),balance.value);checked++;
}
for(let e of [loom,depth,quant,prefix,sub,balance]){let v=e.value;e.value=null;same(e.value,v);e.formResetCallback();same(JSON.parse(e.saved),e.value)}
console.log('Sashiko I source-model oracle: '+checked+' actual isolated combinations; browser geometry remains hosted.');
