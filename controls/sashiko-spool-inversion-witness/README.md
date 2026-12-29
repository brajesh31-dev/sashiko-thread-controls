# Spool Inversion Witness

Six labeled toy integer spools, exact strictly descending index pairs and reversible adjacent witnessed exchange.

![Original fictional textile stage](../../assets/sashiko-h-spool-inversion-witness.webp)

## Exact native contract

Six labeled values0–5, permutation of label IDs0–5, selected position0–5 and witness ordinal clamped to current pair list. Strict inversion iff earlier value greater than later. Pairs index order; equal excluded; selectedPair null if none. Reset values[4,1,3,1,5,0], identity order, selected0,witness0.

Type: `{values:number[];order:number[];selected:number;witness:number}`. Derived/action interface: `readonly inversions:number[][];readonly inversionCount:number;readonly selectedPair:number[]|null;exchangeAdjacent():boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native spool selection, value slider, previous/next pair; Exchange adjacent pair enabled only for adjacent descending pair and swaps labeled identities, reducing count exactly one. Actual marker spans witness positions, lifted spools, no machinery or real textile sorting.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-spool-inversion-witness name="sample"></sashiko-spool-inversion-witness>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-spool-inversion-witness/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-h.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-h.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-h/lineage.json) and [runtime derivative ledger](../../provenance/folio-h/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
