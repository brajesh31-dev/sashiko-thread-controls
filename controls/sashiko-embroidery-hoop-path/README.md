# Embroidery Hoop Path

Select an ordered route through eight eyelet points on an indigo hoop, actual thread polyline and length with undo.

![Original fictional textile stage](../../assets/sashiko-a-embroidery-hoop-path.webp)

## Native state and invariants

Path array distinct zero-based eyelet IDs0–7, closed boolean. Closure requires at least3. points is copied real fixed normalized coordinates and explicit first point when closed. pathLength is successive Euclidean toy lengths. appendEyelet(i) rejects duplicate, invalid, disabled and closed; undo opens closed path first, else removes final point. Reset [0,2,4], open.

Type: `{path:number[];closed:boolean}`. Derived interface: `readonly points:number[][];readonly pathLength:number;appendEyelet(i:number):boolean;undo():boolean;`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.

## Mechanism and use

Direct native eyelet buttons and separate labeled selector/Append support touch and keyboard, close checkbox, Undo. Real SVG polyline runs through exact eyelet positions. All state local, no navigation/routing service.

## Integrate one independent module

Use the original source file [index.js](index.js) as a native ES module and mount `<sashiko-embroidery-hoop-path name="sample"></sashiko-embroidery-hoop-path>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/sashiko-embroidery-hoop-path/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.

## Accessibility and lifecycle

Native input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.

## Verify

[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution passed at the exact Folio A source revision; see [verified evidence](../../docs/FOLIO-A.md). [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each original crop; [runtime derivative ledger](../../provenance/folio-a/runtime-lineage.json) tracks separately verified lossless display derivatives and actual embedded bytes.

Native DOM method boundary: `append(...nodes)` remains the inherited HTMLElement method, for adding light-DOM Nodes or strings. `appendEyelet(i)` is the distinct numbered-eyelet action; native child insertion never mutates the path value. The native browser and strict TypeScript fixtures check this interface.
