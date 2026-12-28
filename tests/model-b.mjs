// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_B} from '../catalog-b.js';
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
const [motif,hem,splice,notch,miter,twist]=ITEMS_B.map(load);const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let phase=-80;phase<=80;phase++){motif.value={phase};let p=phase-20*Math.floor(phase/20),candidates=[-p,20-p],delta=candidates.reduce((a,b)=>Math.abs(a)<=Math.abs(b)?a:b);if(delta===0)delta=0;assert.equal(motif.value.phase,p);assert.equal(motif.alignmentDelta,delta);assert.equal(motif.distance,Math.abs(delta));same(JSON.parse(motif.saved),motif.value);checked++}
for(let a=0;a<=20;a+=5)for(let b=0;b<=20;b+=5)for(let c=0;c<=20;c+=5)for(let d=0;d<=20;d+=5){hem.value={depths:[a,b,c,d],selected:2};let want=[a,b,c,d].reduce((n,x)=>n+25*(100-x),0);assert.equal(hem.retainedArea,want);assert.equal(hem.removedArea+hem.retainedArea,10000);same(JSON.parse(hem.saved),hem.value);checked++}
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++){let c=24-a-b;if(c<1)continue;for(let selected=0;selected<3;selected++){let segments=[{length:a,tone:'indigo'},{length:b,tone:'linen'},{length:c,tone:'ochre'}];splice.value={segments,selected};let before=splice.value,src=segments[selected];assert.equal(splice.splitSelected(),src.length>=2);if(src.length>=2){let v=splice.value,x=Math.floor(src.length/2);assert.deepEqual(JSON.parse(JSON.stringify(v.segments.slice(selected,selected+2))),[{length:x,tone:src.tone},{length:src.length-x,tone:src.tone}]);assert.equal(splice.mergeNext(),true);same(splice.value,before);assert.equal(splice.undoSplice(),true);assert.equal(splice.value.segments.length,4);assert.equal(splice.undoSplice(),false)}splice.value=before;assert.equal(splice.recolorSelected('ochre'),src.tone!=='ochre');if(src.tone!=='ochre'){assert.equal(splice.undoSplice(),true);same(splice.value,before)}same(JSON.parse(splice.saved),splice.value);checked++}}
const A=[10,35,60,85],B=[15,35,65,90];for(let offset=-15;offset<=15;offset++)for(let tolerance=0;tolerance<=5;tolerance++){notch.value={offset,tolerance};let want=A.flatMap((x,i)=>B.map((y,j)=>({first:i,second:j,delta:x-y-offset}))).filter(x=>Math.abs(x.delta)<=tolerance);same(notch.matchingNotches,want);same(JSON.parse(notch.saved),notch.value);checked++}
for(let inset=0;inset<=25;inset++)for(let corner of ['square','miter']){miter.value={inset,corner};assert.equal(miter.borderArea,2*inset*100+2*inset*(80-2*inset));assert.equal(miter.innerArea+miter.borderArea,8000);same(JSON.parse(miter.saved),miter.value);checked++}
for(let turns=0;turns<=4;turns++)for(let phase=0;phase<360;phase+=15)for(let direction of ['left','right']){twist.value={turns,phase,direction};let want=[];if(turns)for(let deg=-1800;deg<=1800;deg+=180){let x=(deg-phase)*100/(360*turns*(direction==='right'?1:-1));if(x>1e-9&&x<100-1e-9)want.push(x)}want.sort((a,b)=>a-b);let actual=twist.crossingPositions;assert.equal(actual.length,want.length);for(let i=0;i<want.length;i++)assert.ok(Math.abs(actual[i]-want[i])<1e-9);same(JSON.parse(twist.saved),twist.value);checked++}
for(let x of [motif,hem,splice,notch,miter,twist]){let p=JSON.stringify(x.value);x.value=null;assert.equal(JSON.stringify(x.value),p);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Sashiko B source-model oracle:',checked,'actual isolated combinations; browser geometry remains hosted.');
