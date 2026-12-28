# Button Spacing Placket

Evenly space independently rendered buttons on a physical indigo placket, using exact count and inset.

![Original fictional textile stage](../../assets/sashiko-a-button-spacing-placket.webp)

## Native state and invariants

Count integer2–6 and end inset0–25 percent. Interval=(100-2*inset)/(count-1), exact position i=inset+i*interval. Reset count4/inset10.

Type: `{count:number;inset:number}`. Derived interface: `readonly spacing:number;readonly positions:number[];`. Valid programmatic setters synchronize silently; genuine native actions emit composed bubbling input/change as appropriate. Canonical FormData value is JSON, not the rounded reading.

## Mechanism and use

Native ranges change actual count of individually rendered button layers and real positions along original vertical placket. Hidden unused buttons do not leave ghosts. No real garment fit or manufacturing guidance.

## Integrate one independent module

Use the original source file [index.js](index.js) as a native ES module and mount `<sashiko-button-spacing-placket name="sample"></sashiko-button-spacing-placket>` in a native form. No framework, external dependency, global store or audio. [Standalone form demo](../../demos/sashiko-button-spacing-placket/index.html) shows actual native JSON and validity. [Types](index.d.ts) are source-side declarations. The private manifest does not assert npm availability or a license.

## Accessibility and lifecycle

Native input/select/button labels, visible focus, input/change event composition, disabled fieldset callback and native reset are built into each instance. Decorative original layer images have empty alternative text; textual readout, labels and actual derived state carry meaning. Reduced motion removes decorative transitions. Independent instances share no mutable state.

## Verify

[Independent source oracle](../../tests/model-a.mjs) uses actual class with inert DOM and distinct arithmetic checks. [Hosted browser fixture](../../tests/browser-a.mjs) exercises native form, keyboard, touch, actual geometry and negative/reversal paths at 930/390/320×normal/reduced. Hosted execution passed at the exact Folio A source revision; see [verified evidence](../../docs/FOLIO-A.md). [Exact artwork lineage](../../provenance/folio-a/lineage.json) verifies each original crop; [runtime derivative ledger](../../provenance/folio-a/runtime-lineage.json) tracks separately verified lossless display derivatives and actual embedded bytes.
