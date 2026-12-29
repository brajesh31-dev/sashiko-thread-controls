# Stitch Projection Ledger

Editable binary 4×4 chart with independent row/column targets; exact marginal counts, deltas and selected crossing.

![Original fictional textile stage](../../assets/sashiko-h-stitch-projection-ledger.webp)

## Exact native contract

Sixteen Boolean marks; row/column targets four integers0–4 each, selected row and column0–3. Marginal counts and independently computed deltas actual minus target; crossingMarked returns actual selected cell. Reset marks0,1,5,6,10,15, targets all2, row1,column1.

Type: `{cells:boolean[];rowTargets:number[];columnTargets:number[];row:number;column:number}`. Derived/action interface: `readonly rowCounts:number[];readonly columnCounts:number[];readonly rowDeltas:number[];readonly columnDeltas:number[];readonly crossingMarked:boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native row/column marginal buttons choose crossing, cell buttons toggle mark and update crossing. Two independent target sliders, Clear marks and reset. Original brass ring tracks intersection, rust highlights marked cells in excess rows or columns, not a repair solver.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-stitch-projection-ledger name="sample"></sashiko-stitch-projection-ledger>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-stitch-projection-ledger/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-h.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-h.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-h/lineage.json) and [runtime derivative ledger](../../provenance/folio-h/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
