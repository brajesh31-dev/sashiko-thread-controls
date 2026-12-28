# Cross-Stitch Pair Ledger

Two independent diagonal bits per cell, exact empty/single/completed counts and selected diagonal.

![Original fictional textile stage](../../assets/sashiko-e-cross-stitch-pair-ledger.webp)

## Exact native contract

Sixteen numeric bit masks0–3; bit1 rising, bit2 falling, selected diagonal0 or1, cell0–15. Empty0, single1 or2, cross3. Toggle XORs exactly active bit and selects cell. Reset all0, rising, first cell.

Type: `{cells:number[];diagonal:0|1;selected:number}`. Derived/action interface: `readonly emptyCount:number;readonly singleCount:number;readonly crossCount:number;toggleDiagonal(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell toggles, diagonal select and Clear chart. Actual independent overlaid strokes show stored bits, separate original shuttle moves toward selected cell and orientation; other diagonal remains preserved. Fictional diagram only.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-cross-stitch-pair-ledger name="sample"></sashiko-cross-stitch-pair-ledger>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-cross-stitch-pair-ledger/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-e.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-e.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-e/lineage.json) and [runtime derivative ledger](../../provenance/folio-e/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
