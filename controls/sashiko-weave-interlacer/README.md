# Weave Interlacer

Actual 4×4 interlacing matrix with visible over/under ordering of independent textile ribbons, pattern and phase.

![Original fictional textile stage](../../assets/sashiko-a-weave-interlacer.webp)

## Native state and invariants

Pattern plain/twill/basket, phase0..3. Matrix is 4×4 boolean; true vertical ribbon is above, false horizontal. Exact rules plain (r+c+phase)%2=0; twill (r+c+phase)%4<2; basket (floor(r/2)+floor(((c+phase)%4)/2))%2=0. Reset plain/0.

Type: `{pattern:"plain"|"twill"|"basket";phase:number}`. Derived interface: `readonly matrix:boolean[][];`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.

## Mechanism and use

Native pattern select and phase range update actual CSS z-index for each crossing. Each cell announces row, column and top ribbon; distinct native model state. Fictional visual pattern rules, no claim of traditional textile practice.

## Integrate one independent module

Use the original source file [index.js](index.js) as a native ES module and mount `<sashiko-weave-interlacer name="sample"></sashiko-weave-interlacer>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/sashiko-weave-interlacer/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.

## Accessibility and lifecycle

Native input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.

## Verify

[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution passed at the exact Folio A source revision; see [verified evidence](../../docs/FOLIO-A.md). [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each original crop; [runtime derivative ledger](../../provenance/folio-a/runtime-lineage.json) tracks separately verified lossless display derivatives and actual embedded bytes.
