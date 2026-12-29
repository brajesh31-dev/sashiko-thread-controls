import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {ITEMS_I,TARGET} from '../catalog-i.js';
import {ITEMS} from '../catalog.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),pkg=JSON.parse(readFileSync('package.json','utf8')),lineage=JSON.parse(readFileSync('provenance/folio-i/lineage.json','utf8'));
assert.equal(TARGET,240);assert.equal(ITEMS_I.length,6);assert.equal(pkg.private,true);assert.equal(pkg.license,'UNLICENSED');assert.equal(pkg.dependencies,undefined);
assert.equal(lineage.sources.length,2);assert.equal(lineage.assets.length,15);
for(const s of lineage.sources){assert.equal(sha(readFileSync(s.source)),s.sha256);assert.ok(s.fullyTransparentPixels>10000)}
for(const item of lineage.assets){const b=readFileSync(item.asset);assert.equal(sha(b),item.sha256);assert.ok(item.fullyTransparentPixels>0&&item.alphaExtrema[1]>200);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}
assert.equal(readdirSync('controls').length,54);assert.equal(Object.keys(pkg.exports).length,54);
const runtimeLineage=JSON.parse(readFileSync('provenance/folio-i/runtime-lineage.json','utf8'));assert.equal(runtimeLineage.runtimeDerivatives.length,9);assert.equal(runtimeLineage.maxStageCSSWidth,450);for(const r of runtimeLineage.runtimeDerivatives){assert.equal(sha(readFileSync(r.source)),r.sourceSha256);assert.equal(sha(readFileSync(r.runtime)),r.runtimeSha256);assert.ok(r.runtimeBytes<r.sourceBytes&&r.alphaThreshold128IoU>=.985&&r.alphaMAE<=2&&r.compositePSNRDarkLight.every(x=>x==='exact'||x>=36))}
for(const [ordinal,item] of ITEMS_I.entries()){
 const f='controls/'+item.slug+'/index.js',s=readFileSync(f,'utf8');execFileSync(process.execPath,['--check',f]);assert.deepEqual(pkg.exports['./'+item.slug],{types:'./controls/'+item.slug+'/index.d.ts',default:'./'+f});
 assert.ok(s.includes('customElements.define("'+item.slug+'"')&&s.includes('formAssociated=true')&&s.includes('attachInternals()')&&s.includes('prefers-reduced-motion'));
 const raw=[...s.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m=>Buffer.from(m[1],'base64'));assert.equal(raw.length,item.embedded.length);for(const p of item.embedded)assert.ok(raw.some(b=>b.equals(readFileSync(p))));
 const code=s.replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g,'ART');
 assert.ok(!/(?:\bAudioContext\b|\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bnavigator\.clipboard\b|\blocalStorage\b|\bsessionStorage\b|\bwindow\.open\b|\bgeolocation\b|\bimport\b\s*(?:\(|[\w{*])|https?:\/\/)/.test(code));
 assert.ok(!/\b(?:get|set)\s+(?:matches|tagName|id|title|style|dataset|className)\s*\(/.test(code));
 assert.ok(!/\bappend\s*\(i\)\s*\{/.test(code),'must not shadow native Element.append');
 const demo=readFileSync('demos/'+item.slug+'/index.html','utf8');assert.ok(demo.includes('class="edition">Folio I · '+(49+ordinal)+'<'));assert.ok(demo.includes('class="kicker">'+item.category+'<')&&demo.includes('demo.js'));
 assert.ok(readFileSync('controls/'+item.slug+'/index.d.ts','utf8').includes('HTMLElementTagNameMap'));
}
for(const f of ['gallery.js','demo.js','tests/browser-i.mjs','tests/types-i.ts'])execFileSync(process.execPath,['--check',f]);
console.log('Sashiko Folio I: 6 native standalone modules, 15 exact original raster asset hashes across two original generated sources, correct category route, exact embedded originals or verified runtime derivatives, typed private exports.');

const site='https://brajesh31-dev.github.io/sashiko-thread-controls/';const expected=[site,...ITEMS.map(e=>site+'demos/'+e.slug+'/')];const map=[...readFileSync('sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);assert.deepEqual(map,expected);for(const [path,url] of [['index.html',site],...ITEMS.map(e=>['demos/'+e.slug+'/index.html',site+'demos/'+e.slug+'/'])]){const h=readFileSync(path,'utf8');assert.ok(h.includes('rel="canonical" href="'+url+'"')&&h.includes('property="og:url" content="'+url+'"'))}const wf=readFileSync('.github/workflows/pages.yml','utf8');assert.ok(wf.includes('pages_artifact:')&&wf.includes('sashiko-pages-%s-%s')&&wf.includes('EXPECTED_ARTIFACT_ID')&&wf.includes('npm run typecheck')&&wf.includes('CHROMIUM_PATH="$browser" npm test'));assert.ok(!wf.includes('playwright install'));console.log('55 canonical routes, exact artifact-gate workflow prepared');
const prior=JSON.parse(readFileSync('provenance/folio-abcdefgh-preservation.json','utf8'));for(const f of prior.files){const b=readFileSync(f.path);assert.equal(sha(b),f.sha256);assert.equal(b.length,f.bytes)}console.log(prior.files.length+' prior A+B+C+D+E+F+G+H source/art/types/demos/guide/provenance paths exact');

const galleryDigest=sha(readFileSync('gallery.js')).slice(0,12);assert.ok(readFileSync('index.html','utf8').includes('src="./gallery.js?v='+galleryDigest+'"'),'gallery entrypoint must reference actual content hash');console.log('Content-versioned gallery module matches exact source hash');

assert.ok(readFileSync('index.html','utf8').includes('class="edition">Folios A–I · cloth study no. 09<'));
