// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_G} from '../catalog-g.js';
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
const [hole,palette,loom,water,needle,coupon]=ITEMS_G.map(load),same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
const arr=bits=>Array.from({length:16},(_,i)=>!!(bits&(1<<i)));
const border=0xf99f,left=0x1111,right=0x8888;
function flood(seed,white){let c=seed;for(;;){let n=(c|((c&~right)<<1)|((c&~left)>>1)|(c<<4)|(c>>4))&white&65535;if(n===c)return c;c=n}}
const indices=bits=>Array.from({length:16},(_,i)=>i).filter(i=>bits&(1<<i));
for(let mask=0;mask<65536;mask++){let cells=arr(mask),white=(~mask)&65535,out=flood(white&border,white),rest=white&~out,holes=[];while(rest){let bit=rest&-rest,part=flood(bit,rest),cs=indices(part);holes.push({label:holes.length+1,cells:cs,size:cs.length});rest&=~part}let selected=mask%16;hole.value={cells,selected,mode:'inspect'};same(hole.outsideCells,indices(out));same(hole.holes,holes);assert.equal(hole.holeCount,holes.length);assert.equal(hole.holeArea,holes.reduce((a,b)=>a+b.size,0));assert.equal(hole.selectedRegion,cells[selected]?'marked':out&(1<<selected)?'outside':'hole-'+holes.find(h=>h.cells.includes(selected)).label);same(JSON.parse(hole.saved),hole.value);checked++}
function checkPalette(counts,selected){palette.value={counts,selected};let total=counts.reduce((a,b)=>a+b,0),c=Array.from({length:6},(_,i)=>counts.slice(0,i+1).reduce((a,b)=>a+b,0));let levels=c.map(x=>total===0?null:Math.floor(5*x/total));assert.equal(palette.totalPopulation,total);same(palette.cumulativeCounts,c);same(palette.mappedLevels,levels);assert.equal(palette.selectedLevel,levels[selected]);same(JSON.parse(palette.saved),palette.value);checked++}
for(let n=0;n<729;n++){let a=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3);for(let s=0;s<6;s++)checkPalette(a,s)}
for(let n=0;n<4096;n++)checkPalette(Array.from({length:6},(_,i)=>((n*(13+i*17)+i*41)>>>i)%7),n%6);
// Independent enumeration of all valid row vectors, sorted cardinality descending then lexical.
let assignments=[];for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++){let v=[a,b,c,d],p=v.flatMap((x,i)=>x<4?[{row:i,col:x}]:[]);if(new Set(p.map(x=>x.col)).size!==p.length)continue;let mask=p.reduce((n,x)=>n|(1<<(x.row*4+x.col)),0);assignments.push({v,p,mask})}assignments.sort((a,b)=>b.p.length-a.p.length||a.v.join('').localeCompare(b.v.join('')));
for(let bits=0;bits<65536;bits++){let expected=assignments.find(x=>(x.mask&bits)===x.mask);loom.value={cells:arr(bits)};same(loom.assignment,expected.v.map(x=>x===4?null:x));same(loom.pairs,expected.p);assert.equal(loom.matchingSize,expected.p.length);same(JSON.parse(loom.saved),loom.value);checked++}
function verifyWater(initial,increments,selected){water.value={initial,increments,selected};let raw=Array.from({length:6},(_,i)=>increments.slice(0,i+1).reduce((a,b)=>a+b,0)),levels=raw.map(x=>initial+x),required=Array.from({length:37},(_,i)=>i).find(i=>raw.every(x=>x+i>=0)),first=levels.findIndex(x=>x<0);same(water.prefixIncrements,raw);same(water.levels,levels);assert.equal(water.minimumInitial,required);assert.equal(water.shortfall,Math.max(0,required-initial));assert.equal(water.firstDeficit,first<0?null:first);same(water.recoveredLevels,raw.map(x=>Math.max(initial,required)+x));same(JSON.parse(water.saved),water.value);checked++}
for(let n=0;n<729;n++){let increments=Array.from({length:6},(_,i)=>2*(Math.floor(n/3**i)%3-1));for(let initial of [0,1,2,5,12,36])verifyWater(initial,increments,n%6)}
for(let n=0;n<2048;n++)verifyWater(n%37,Array.from({length:6},(_,i)=>((n*(17+i*3)+i*29)>>>i)%13-6),n%6);
for(let n=0;n<729;n++){let tokens=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3),w=tokens.join(''),pairs=Array.from({length:6},(_,i)=>(w+w).slice(i,i+2));let matrix=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>pairs.filter(s=>s===String(i)+j).length));for(let from=0;from<3;from++)for(let to=0;to<3;to++){needle.value={tokens,from,to,selected:n%6};same(needle.transitionMatrix,matrix);same(needle.matchingSteps,pairs.flatMap((s,i)=>s===String(from)+to?[i]:[]));assert.equal(needle.selectedCount,matrix[from][to]);assert.equal(needle.transitionMatrix.flat().reduce((a,b)=>a+b,0),6);same(JSON.parse(needle.saved),needle.value);checked++}}
// Independent descending dynamic-programming counts and recursive labeled witness oracle.
function checkCoupon(weights,enabled,selected,target,witness){let dp=Array(37).fill(0);dp[0]=1;for(let i=0;i<6;i++)if(enabled[i])for(let j=36;j>=weights[i];j--)dp[j]+=dp[j-weights[i]];let wanted=[];function walk(i,ids,sum,mask){if(i===6){if(sum===target)wanted.push({ids,mask});return}walk(i+1,ids,sum,mask);if(enabled[i])walk(i+1,[...ids,i],sum+weights[i],mask|(1<<i))}walk(0,[],0,0);wanted.sort((a,b)=>a.mask-b.mask);coupon.value={weights,enabled,selected,target,witness};same(coupon.distribution,dp);same(coupon.witnesses,wanted.map(x=>x.ids));assert.equal(coupon.witnessCount,dp[target]);let pos=Math.max(0,Math.min(Math.max(0,wanted.length-1),witness));assert.equal(coupon.value.witness,pos);same(coupon.selectedWitness,wanted[pos]?.ids??null);same(JSON.parse(coupon.saved),coupon.value);checked++}
for(let mask=0;mask<64;mask++)for(let n=0;n<12;n++){let enabled=Array.from({length:6},(_,i)=>!!(mask&(1<<i))),weights=Array.from({length:6},(_,i)=>((n*3+i*7+Math.floor(n/3))%6)+1);for(let target=0;target<=36;target++)checkCoupon(weights,enabled,n%6,target,target%7)}
for(let n=0;n<729;n++)checkCoupon(Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3+1),Array.from({length:6},(_,i)=>!!(n&(1<<i))),n%6,n%19,12);
for(let x of [hole,palette,loom,water,needle,coupon]){let before=x.value;x.value=null;same(x.value,before);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Sashiko G source-model oracle:',checked,'actual isolated combinations; browser geometry remains hosted.');
