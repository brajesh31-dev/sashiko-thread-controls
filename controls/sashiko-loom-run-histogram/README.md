# Loom Run Histogram

Editable 12-cell binary strip, exact maximal same-tone runs without wrap and histogram by run length; selected run witness.

![Original fictional textile stage](../../assets/sashiko-h-loom-run-histogram.webp)

## Exact native contract

Twelve Boolean tone cells; selected run ordinal clamped to maximal runs. All maximal contiguous same-tone runs, no wrap, inclusive start/end, exact length-frequency array length13; reset [true,true,false,false,false,true,false,false,true,true,true,false], selected0.

Type: `{cells:boolean[];selected:number}`. Derived/action interface: `readonly runs:{start:number;end:number;length:number;tone:boolean}[];readonly histogram:number[];readonly selectedRun:{start:number;end:number;length:number;tone:boolean};`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell buttons toggle tone; previous/next navigate witness, Invert tones preserves boundaries and histogram, Reset exact. Original pointer physically spans selected run and tile color follows state; not a craft instruction or period detector.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-loom-run-histogram name="sample"></sashiko-loom-run-histogram>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-loom-run-histogram/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-h.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-h.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-h/lineage.json) and [runtime derivative ledger](../../provenance/folio-h/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
