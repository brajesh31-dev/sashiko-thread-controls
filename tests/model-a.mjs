// Supplemental actual class model verification with inert DOM nodes and manually driven fake timer queue.
// Hosted browser geometry, form lifecycle and actual elapsed visual frame timing remain separate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {ITEMS_A} from '../catalog-a.js';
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
const [stitch,pleat,weave,spacing,hoop,spool]=ITEMS_A.map(load);const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));let checked=0;
for(let length=3;length<=15;length++)for(let gap=2;gap<=12;gap++){stitch.value={length,gap};let want=0;for(let i=0;i<100;i++)if(i%(length+gap)<length)want++;assert.equal(stitch.coverage,want);same(JSON.parse(stitch.saved),stitch.value);checked++}
for(let count=1;count<=6;count++)for(let depth=1;depth<=4;depth++){pleat.value={count,depth};assert.equal(pleat.remaining+pleat.takeUp,60);assert.equal(pleat.remaining,60-Array(count).fill(2*depth).reduce((a,b)=>a+b,0));same(JSON.parse(pleat.saved),pleat.value);checked++}
const base={plain:[[1,0,1,0],[0,1,0,1],[1,0,1,0],[0,1,0,1]],twill:[[1,1,0,0],[1,0,0,1],[0,0,1,1],[0,1,1,0]],basket:[[1,1,0,0],[1,1,0,0],[0,0,1,1],[0,0,1,1]]};for(const pattern of Object.keys(base))for(let phase=0;phase<4;phase++){weave.value={pattern,phase};same(weave.matrix,base[pattern].map(row=>[...row.slice(phase),...row.slice(0,phase)].map(Boolean)));same(JSON.parse(weave.saved),weave.value);checked++}
for(let count=2;count<=6;count++)for(let inset=0;inset<=25;inset++){spacing.value={count,inset};let a=spacing.positions;assert.equal(a.length,count);assert.ok(Math.abs(a[0]-inset)<1e-9&&Math.abs(a.at(-1)-(100-inset))<1e-9);for(let i=1;i<a.length;i++)assert.ok(Math.abs(a[i]-a[i-1]-spacing.spacing)<1e-9);same(JSON.parse(spacing.saved),spacing.value);checked++}
const originalHoopValue=JSON.stringify(hoop.value);assert.equal(hoop.append('native literal'),undefined);assert.deepEqual(hoop.children,['native literal']);assert.equal(JSON.stringify(hoop.value),originalHoopValue);assert.equal(typeof hoop.appendEyelet,'function');
const coords=[[50,24],[72,33],[81,55],[72,77],[50,86],[28,77],[19,55],[28,33]];for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){if(new Set([a,b,c]).size!==3)continue;for(const closed of [false,true]){let path=[a,b,c];hoop.value={path,closed};let p=(closed?[a,b,c,a]:path).map(i=>coords[i]);let want=p.slice(1).reduce((n,q,i)=>n+Math.sqrt((q[0]-p[i][0])**2+(q[1]-p[i][1])**2),0);same(hoop.points,p);assert.ok(Math.abs(hoop.pathLength-want)<1e-9);assert.equal(hoop.appendEyelet(a),false);assert.equal(hoop.undo(),true);same(hoop.value,closed?{path,closed:false}:{path:[a,b],closed:false});same(JSON.parse(hoop.saved),hoop.value);checked++}}
for(let turns=0;turns<=48;turns++){spool.value={turns};assert.equal(spool.fullLayers*12+spool.remainder,turns);assert.ok(spool.remainder>=0&&spool.remainder<12);same(JSON.parse(spool.saved),spool.value);checked++}
for(const x of [stitch,pleat,weave,spacing,hoop,spool]){const previous=JSON.stringify(x.value);x.value=null;assert.equal(JSON.stringify(x.value),previous);x.formResetCallback();same(JSON.parse(x.saved),x.value)}
console.log('Sashiko A source-model oracle:',checked,'actual isolated combinations; browser geometry remains hosted.');
