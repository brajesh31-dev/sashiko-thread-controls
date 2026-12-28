# Running Stitch Seam

Actual stitch length and gap change a visible dashed seam on indigo fabric, with a separate moving needle.

![Original fictional textile stage](../../assets/sashiko-a-running-stitch-seam.webp)

## Native state and invariants

Length and gap bounded integers3–15 and2–12. The literal SVG line runs from0 to100 and CSS stroke-dasharray uses length/gap; coverage is floor(100/(length+gap))*length plus the clipped final stitch, ignoring cosmetic round cap extension. Reset length8/gap5.

Type: `{length:number;gap:number}`. Derived interface: `readonly coverage:number;`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.

## Mechanism and use

Two native range inputs support keyboard/touch and emit input/change. Actual SVG dash geometry changes; independent original needle position marks first stitch endpoint, not a decorative static icon. No real sewing procedure.

## Integrate one independent module

Use the original source file [index.js](index.js) as a native ES module and mount `<sashiko-running-stitch-seam name="sample"></sashiko-running-stitch-seam>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/sashiko-running-stitch-seam/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.

## Accessibility and lifecycle

Native input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.

## Verify

[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution passed at the exact Folio A source revision; see [verified evidence](../../docs/FOLIO-A.md). [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each original crop; [runtime derivative ledger](../../provenance/folio-a/runtime-lineage.json) tracks separately verified lossless display derivatives and actual embedded bytes.
