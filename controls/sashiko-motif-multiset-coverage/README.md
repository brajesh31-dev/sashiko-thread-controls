# Motif Multiset Coverage

Two independent six-symbol arrays, exact multiset intersection count, required missing and offered surplus counts.

![Original fictional textile stage](../../assets/sashiko-h-motif-multiset-coverage.webp)

## Exact native contract

Two independent 6-element arrays of symbols0–2; selected side required/offered and index0–5. Count per symbol; overlap min, missing required minus overlap, surplus offered minus overlap; coverage sum. Reset required[0,0,1,1,2,2], offered[0,1,1,1,2,2], offered0.

Type: `{required:number[];offered:number[];side:"required"|"offered";selected:number}`. Derived/action interface: `readonly requiredCounts:number[];readonly offeredCounts:number[];readonly overlapCounts:number[];readonly missingCounts:number[];readonly surplusCounts:number[];readonly coverage:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native tokens select side/index; symbol select changes only current token; Swap trays exchanges arrays. Real original symbol tiles lift for first covered occurrence in each tray per tone. Order does not affect multiplicities, no alignment or real use.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-motif-multiset-coverage name="sample"></sashiko-motif-multiset-coverage>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-motif-multiset-coverage/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-h.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-h.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-h/lineage.json) and [runtime derivative ledger](../../provenance/folio-h/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
