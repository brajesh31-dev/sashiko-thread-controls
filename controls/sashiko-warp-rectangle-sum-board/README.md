# Warp Rectangle Sum Board

Editable 4×4 toy integer board with two opposite corners; exact inclusive rectangular sum, dimensions and area.

![Original fictional textile stage](../../assets/sashiko-h-warp-rectangle-sum-board.webp)

## Exact native contract

Sixteen row-major integers −4 to4, corners a/b and selected index0–15, corner placement a or b. Inclusive bounds independent of corner order, exact coveredCells/rectangleArea/rectangleSum. Reset [1,2,0,-1,2,3,-2,0,1,0,4,-3,0,2,1,1], a0,b5,selected5,b.

Type: `{cells:number[];a:number;b:number;selected:number;corner:"a"|"b"}`. Derived/action interface: `readonly rectangle:{top:number;bottom:number;left:number;right:number;width:number;height:number};readonly coveredCells:number[];readonly rectangleArea:number;readonly rectangleSum:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Buttons place chosen corner and select cell; slider changes selected integer, Swap corners retains exact bounds and sum. Original indigo and flax inserts visually distinguish included samples; signed sum belongs only to toy chart, not fabric measurements.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-warp-rectangle-sum-board name="sample"></sashiko-warp-rectangle-sum-board>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-warp-rectangle-sum-board/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-h.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-h.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-h/lineage.json) and [runtime derivative ledger](../../provenance/folio-h/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
