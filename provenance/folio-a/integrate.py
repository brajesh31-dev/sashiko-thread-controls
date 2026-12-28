from pathlib import Path
import subprocess,json,html,os
ROOT=Path(__file__).resolve().parents[2];os.chdir(ROOT)
subprocess.run(['python','provenance/folio-a/crop.py'],check=True);subprocess.run(['python','provenance/folio-a/optimize-runtime.py'],check=True);subprocess.run(['python','provenance/folio-a/build.py'],check=True)
entries=json.loads(Path('catalog-a.js').read_text().split('export const ITEMS_A=')[1].rstrip(';\n'))
types=['{length:number;gap:number}','{count:number;depth:number}','{pattern:"plain"|"twill"|"basket";phase:number}','{count:number;inset:number}','{path:number[];closed:boolean}','{turns:number}']
extra=['readonly coverage:number;','readonly remaining:number;readonly takeUp:number;','readonly matrix:boolean[][];','readonly spacing:number;readonly positions:number[];','readonly points:number[][];readonly pathLength:number;appendEyelet(i:number):boolean;undo():boolean;','readonly fullLayers:number;readonly remainder:number;']
details=[
 ('Length and gap bounded integers3–15 and2–12. The literal SVG line runs from0 to100 and CSS stroke-dasharray uses length/gap; coverage is floor(100/(length+gap))*length plus the clipped final stitch, ignoring cosmetic round cap extension. Reset length8/gap5.','Two native range inputs support keyboard/touch and emit input/change. Actual SVG dash geometry changes; independent original needle position marks first stitch endpoint, not a decorative static icon. No real sewing procedure.'),
 ('Count integer1–6 and depth1–4. Fixed illustrative 60 toy units, takeUp=2*count*depth, remaining=60-takeUp; positive range12..58. Reset count3/depth2.','Native ranges modify real count and depth, exactly count separate fold layers visible. Actual pale folded strip width scales to remaining/60; moving edge marks remaining width. No real fabric measurements.'),
 ('Pattern plain/twill/basket, phase0..3. Matrix is 4×4 boolean; true vertical ribbon is above, false horizontal. Exact rules plain (r+c+phase)%2=0; twill (r+c+phase)%4<2; basket (floor(r/2)+floor(((c+phase)%4)/2))%2=0. Reset plain/0.','Native pattern select and phase range update actual CSS z-index for each crossing. Each cell announces row, column and top ribbon; distinct native model state. Fictional visual pattern rules, no claim of traditional textile practice.'),
 ('Count integer2–6 and end inset0–25 percent. Interval=(100-2*inset)/(count-1), exact position i=inset+i*interval. Reset count4/inset10.','Native ranges change actual count of individually rendered button layers and real positions along original vertical placket. Hidden unused buttons do not leave ghosts. No real garment fit or manufacturing guidance.'),
 ('Path array distinct zero-based eyelet IDs0–7, closed boolean. Closure requires at least3. points is copied real fixed normalized coordinates and explicit first point when closed. pathLength is successive Euclidean toy lengths. appendEyelet(i) rejects duplicate, invalid, disabled and closed; undo opens closed path first, else removes final point. Reset [0,2,4], open.','Direct native eyelet buttons and separate labeled selector/Append support touch and keyboard, close checkbox, Undo. Real SVG polyline runs through exact eyelet positions. All state local, no navigation/routing service.'),
 ('Turns integer0–48; fullLayers=floor(turns/12), remainder=turns%12. Reset0. Visual four layer bars reflect actual per-layer fraction. No auto timers or simulated progress.','Native range and Wind/Unwind buttons commit real reversible state, independent original spool rotates 30° per turn and layer bars fill; limits disable boundary actions. No motor, real equipment or physical instruction.')
]
base='https://brajesh31-dev.github.io/sashiko-thread-controls/'
pkg={'name':'sashiko-thread-controls','version':'0.0.0-preview','type':'module','private':True,'license':'UNLICENSED','description':'Original fictional textile UI controls, source preview, 240 fixed target','exports':{},'scripts':{'check':'node tests/check-a.mjs && node tests/model-a.mjs','test':'node tests/browser-a.mjs','typecheck':'tsc --noEmit -p tests/tsconfig-a.json'},'devDependencies':{'playwright':'1.62.1','typescript':'5.9.3'}}
fixtures=[]
for i,item in enumerate(entries):
 slug=item['slug'];title=item['title'];desc=item['description'];cat=item['category'];d=Path('controls')/slug;cls='Sashiko'+''.join(x.title() for x in slug.removeprefix('sashiko-').split('-'))+'Element'
 (d/'index.d.ts').write_text(f'// Type-only native element contract; runtime index.js registers the tag.\nexport interface {cls} extends HTMLElement {{ value:{types[i]}; {extra[i]} }}\ndeclare global {{interface HTMLElementTagNameMap {{ "{slug}":{cls}; }}}}\n')
 pkg['exports']['./'+slug]={'types':'./'+str(d/'index.d.ts'),'default':'./'+str(d/'index.js')}
 (d/'README.md').write_text(f'# {title}\n\n{desc}\n\n![Original fictional textile stage](../../{item["asset"]})\n\n## Native state and invariants\n\n{details[i][0]}\n\nType: `{types[i]}`. Derived interface: `{extra[i]}`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.\n\n## Mechanism and use\n\n{details[i][1]}\n\n## Integrate one independent module\n\nUse the original source file [index.js](index.js) as a native ES module and mount `<{slug} name="sample"></{slug}>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/{slug}/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.\n\n## Accessibility and lifecycle\n\nNative input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.\n\n## Verify\n\n[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution pending until actual run. [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each crop and embedded image.\n')
 (d/'API.md').write_text(f'# {title} API\n\n{details[i][0]}\n\n## Value and derived state\n\n`value: {types[i]}`\n\nDerived: `{extra[i]}`\n\nProgrammatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.\n\n## Edges\n\n{details[i][1]}\n\nSee [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/{slug}/index.html), [testing](../../docs/TESTING.md).\n')
 h=html.escape;url=base+'demos/'+slug+'/';asset=base+item['asset'];p=Path('demos')/slug;p.mkdir()
 (p/'index.html').write_text(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{h(desc,quote=True)}"><title>{h(title)} · Sashiko Thread</title><link rel="stylesheet" href="../../gallery.css"><link rel="canonical" href="{url}"><meta property="og:type" content="website"><meta property="og:title" content="{h(title,quote=True)}"><meta property="og:description" content="{h(desc,quote=True)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{asset}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{h(title,quote=True)}"><meta name="twitter:description" content="{h(desc,quote=True)}"><meta name="twitter:image" content="{asset}"></head><body data-control="{slug}"><header><a class="brand" href="../../">SASHIKO THREAD</a><span class="edition">Folio A · {i+1:02d}</span></header><main class="demo-main"><span class="kicker">{h(cat)}</span><h1 class="demo-title">{h(title)}</h1><p class="note">{h(desc)}</p><form class="demo-panel"><div class="workbench"></div><div class="state"><h2>Actual native form value</h2><pre id="data" aria-live="polite"></pre><button type="reset">Reset native form</button><p class="note">Local fictional input only. No external action or package availability.</p></div></form><p><a href="../../">Back to collection</a></p></main><footer class="foot">Original fictional textile study · Source preview</footer><script type="module" src="../../demo.js"></script></body></html>')
 fixtures.append(f'import type {{{cls}}} from "../{d}/index.js";\nconst e{i}:{cls}=document.createElement("{slug}");\ne{i}.matches("{slug}");')
Path('tests/types-a.ts').write_text('\n'.join(fixtures)+'''
e0.value={length:8,gap:5};const coverage:number=e0.coverage;
e1.value={count:4,depth:3};const remaining:number=e1.remaining;
e2.value={pattern:"basket",phase:2};const matrix:boolean[][]=e2.matrix;
e3.value={count:6,inset:15};const positions:number[]=e3.positions;
e4.value={path:[0,1,2],closed:true};const length:number=e4.pathLength;e4.undo();e4.appendEyelet(5);
e5.value={turns:24};const layers:number=e5.fullLayers;
// @ts-expect-error unsupported weave rule
e2.value={pattern:"other",phase:0};
// @ts-expect-error readonly output
e0.coverage=3;
// @ts-expect-error invalid path type
e4.value={path:["A"],closed:false};
''')
Path('tests/tsconfig-a.json').write_text('{"compilerOptions":{"target":"ES2022","module":"NodeNext","moduleResolution":"NodeNext","strict":true,"noEmit":true,"skipLibCheck":false,"lib":["ES2022","DOM"]},"files":["types-a.ts"]}\n')
Path('package.json').write_text(json.dumps(pkg,indent=2)+'\n')
Path('sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>'+base+'</loc></url>\n'+''.join('<url><loc>'+base+'demos/'+e['slug']+'/</loc></url>\n' for e in entries)+'</urlset>\n')
rows='\n'.join(f'| [{e["title"]}](controls/{e["slug"]}/README.md) | {e["description"]} | [Demo](demos/{e["slug"]}/index.html) | [JS](controls/{e["slug"]}/index.js) |' for e in entries)
Path('README.md').write_text('''# Sashiko Thread Controls

![Original indigo workshop hoop](assets/sashiko-a-embroidery-hoop-path.webp)

**A seam is a state.** Six independent native textile-inspired instruments begin a fixed target of 240. The collection is an original fictional material study, not a claim of an authentic historical textile artifact or instructions for real craft fabrication. The Japanese textile term is used as broad inspiration for indigo, stitching and repair, without copying cultural artifacts or protected designs.

**Source-preview status:** Six implemented in Folio A; hosted deployment and browser verification pending. 240 is the fixed target, never a completed count. Private manifest, unlicensed; no public package or release availability.

## Contents

- [Catalogue](#catalogue)
- [Integration](#integration)
- [Native state and workflow](#native-state)
- [Design and original material](DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing](docs/TESTING.md)
- [Privacy and security](docs/PRIVACY.md)
- [Release boundary](docs/RELEASE.md)
- [Contribution](CONTRIBUTING.md)

## Catalogue

| Instrument | Actual contract | Standalone | Runtime |
| --- | --- | --- | --- |
'''+rows+'''

## Integration

Each component is one self-contained original ES module registering its native custom element. No framework or runtime dependency; verified original raster artwork embedded in the file (exact crops or separately verified lossless runtime-size derivatives). Import one component:
 
```html
<form id="proof">
  <sashiko-running-stitch-seam name="sample"></sashiko-running-stitch-seam>
  <button type="reset">Reset</button>
</form>
<script type="module" src="./controls/sashiko-running-stitch-seam/index.js"></script>
```

Host reads canonical JSON through FormData. Programmatic setters synchronize silently; genuine user input and committed changes emit composed bubbling native events. Form reset restores exact defaults. There is no package-install availability claim; use local checked source preview under the applicable rights boundary only.

## Native state

The actual interface is the artwork mechanism: a separate needle moves to the dash endpoint, folded linen layers change with take-up, separately rendered warp and weft ribbons change actual paint order, buttons reposition along the placket, native eyelets drive a literal thread path, and a separate spool turns with the exact counter. Text labels and native state make interactions understandable without the visual metaphor.

```mermaid
flowchart LR
  NativeInput[Native input or action] --> State[Bounded instance value]
  State --> Derive[Actual model calculation]
  Derive --> Paint[Original physical layer paint or position]
  State --> Form[Native FormData JSON]
  NativeInput --> Event[Composed input/change]
  Reset[Native form reset] --> State
```

The gallery uses native ES modules and source metadata. The design remains independent, original and local. [Folio A](docs/FOLIO-A.md) documents exact per-control state, edge cases and provenance.

## Verification

`npm run check` runs exact static source, assets, types/fixture syntax and independent actual-source model checks. `npm run typecheck` requires the pinned TypeScript development dependency. `npm test` requires existing hosted Chrome through CHROMIUM_PATH; no installer. The hosted Pages gate requires static, strict typing and all six width/motion browser jobs before upload and official deploy. The split upload/deploy jobs use exact run-attempt artifact identity and bounded visibility verification, without bypassing the official gate. CodeQL is staged as a separate pinned workflow.

## Rights and privacy

Original generation records are retained under [provenance](provenance/folio-a/GENERATION.md); every integral crop is verified from exact original RGBA; separately tracked runtime-size derivatives retain measured alpha/composite fidelity. No protected imagery, music, audio generation, external services, real records, storage or clipboard. All toy models are local. The project is not a real textile manufacturing or measurement guide. See [NOTICE](NOTICE.md), [SECURITY](SECURITY.md), [privacy](docs/PRIVACY.md), [release boundary](docs/RELEASE.md). No license grant or registry submission is asserted.
''')
Path('docs/FOLIO-A.md').write_text('# Folio A — six original native contracts\n\nSix implemented / fixed target240; actual hosted checks pending.\n\n'+'\n\n'.join(f'## [{e["title"]}](../controls/{e["slug"]}/README.md)\n\n{details[i][0]}\n\n{details[i][1]}' for i,e in enumerate(entries))+'\n\nSee [browser fixture](../tests/browser-a.mjs), [model oracle](../tests/model-a.mjs), [original exact artwork](../provenance/folio-a/lineage.json).\n')
