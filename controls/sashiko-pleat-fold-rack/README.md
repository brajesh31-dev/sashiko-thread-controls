# Pleat Fold Rack

Adjust six possible independent folds and toy take-up depth; visible finished width and actual remaining units respond.

![Original fictional textile stage](../../assets/sashiko-a-pleat-fold-rack.webp)

## Native state and invariants

Count integer1–6 and depth1–4. Fixed illustrative 60 toy units, takeUp=2*count*depth, remaining=60-takeUp; positive range12..58. Reset count3/depth2.

Type: `{count:number;depth:number}`. Derived interface: `readonly remaining:number;readonly takeUp:number;`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.

## Mechanism and use

Native ranges modify real count and depth, exactly count separate fold layers visible. Actual pale folded strip width scales to remaining/60; moving edge marks remaining width. No real fabric measurements.

## Integrate one independent module

Use the original source file [index.js](index.js) as a native ES module and mount `<sashiko-pleat-fold-rack name="sample"></sashiko-pleat-fold-rack>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/sashiko-pleat-fold-rack/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.

## Accessibility and lifecycle

Native input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.

## Verify

[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution passed at the exact Folio A source revision; see [verified evidence](../../docs/FOLIO-A.md). [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each original crop; [runtime derivative ledger](../../provenance/folio-a/runtime-lineage.json) tracks separately verified lossless display derivatives and actual embedded bytes.
