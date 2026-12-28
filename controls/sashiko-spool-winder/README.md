# Spool Winder

A bounded manual winding model with a genuinely moving separate bobbin, exact full layers and remaining turns.

![Original fictional textile stage](../../assets/sashiko-a-spool-winder.webp)

## Native state and invariants

Turns integer0–48; fullLayers=floor(turns/12), remainder=turns%12. Reset0. Visual four layer bars reflect actual per-layer fraction. No auto timers or simulated progress.

Type: `{turns:number}`. Derived interface: `readonly fullLayers:number;readonly remainder:number;`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.

## Mechanism and use

Native range and Wind/Unwind buttons commit real reversible state, independent original spool rotates 30° per turn and layer bars fill; limits disable boundary actions. No motor, real equipment or physical instruction.

## Integrate one independent module

Use the original source file [index.js](index.js) as a native ES module and mount `<sashiko-spool-winder name="sample"></sashiko-spool-winder>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/sashiko-spool-winder/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.

## Accessibility and lifecycle

Native input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.

## Verify

[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution passed at the exact Folio A source revision; see [verified evidence](../../docs/FOLIO-A.md). [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each original crop; [runtime derivative ledger](../../provenance/folio-a/runtime-lineage.json) tracks separately verified lossless display derivatives and actual embedded bytes.
