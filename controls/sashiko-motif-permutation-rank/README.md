# Motif Permutation Rank

Four unique textile tile positions with exact lexicographic rank 0–23 and inverse rank seek.

![Original fictional textile stage](../../assets/sashiko-e-motif-permutation-rank.webp)

## Exact native contract

Order exactly four unique integers0–3, selected position0–3. Rank from lexicographic A–D order is integer0–23; rank seek rounds/clamps and returns canonical unique permutation; adjacent swap selects moved position and rejects boundary. Reset [0,1,2,3], selected0.

Type: `{order:number[];selected:number}`. Derived/action interface: `readonly rank:number;seekRank(n:number):boolean;swapSelected(delta:-1|1):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Each identity is a separate original raster tile, actual position responds to ranking; native range selects rank and Swap left/right reversibly move selected position. No asset duplication or automated external action.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-motif-permutation-rank name="sample"></sashiko-motif-permutation-rank>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-motif-permutation-rank/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-e.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-e.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-e/lineage.json) and [runtime derivative ledger](../../provenance/folio-e/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
