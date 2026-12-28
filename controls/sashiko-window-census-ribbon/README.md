# Window Census Ribbon

Count marked cells in a bounded nonwrapping window, all possible window counts and ties.

![Original fictional textile stage](../../assets/sashiko-e-window-census-ribbon.webp)

## Exact native contract

Boolean array12. Width integer1–12, start integer0..12-width (rounded and clamped); windowCounts enumerates every possible nonwrapping contiguous window, count actual selected count, proportion = count/width, maxCount maximum, maxStarts all exact maximizing positions in ascending order. Reset marks [0,2,4,5,8,10], width4/start0.

Type: `{cells:boolean[];width:number;start:number}`. Derived/action interface: `readonly windowCounts:number[];readonly count:number;readonly proportion:number;readonly maxCount:number;readonly maxStarts:number[];`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell buttons toggle actual marks, range width and start, bounded Previous/Next. The separate hollow frame slides and spans the actual selected width, preserving view of included cells. Not cyclic sampling, global histogram or run length.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-window-census-ribbon name="sample"></sashiko-window-census-ribbon>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-window-census-ribbon/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-e.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-e.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-e/lineage.json) and [runtime derivative ledger](../../provenance/folio-e/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
