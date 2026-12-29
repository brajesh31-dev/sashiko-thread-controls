# Patch Hole Census

Editable fictional 4×4 marked chart; exact enclosed four-neighbor background components versus boundary-reachable background.

![Original fictional textile stage](../../assets/sashiko-g-patch-hole-census.webp)

## Exact native contract

16 Boolean marked cells, row-major selected0–15, mode inspect/mark. False cells connect only by shared four-neighbor edges; every empty component touching border belongs to outside. Enclosed components labeled1 onward by smallest member, sorted cells and exact size; holes, outsideCells, holeCount, holeArea; selectedRegion marked/outside/hole-n. Reset marks0,1,2,4,6,8,9,10; selected5 inspect.

Type: `{cells:boolean[];selected:number;mode:"inspect"|"mark"}`. Derived/action interface: `readonly outsideCells:number[];readonly holes:{label:number;cells:number[];size:number}[];readonly holeCount:number;readonly holeArea:number;readonly selectedRegion:string;toggleCell(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell inspection or mark, Toggle selected, Clear marks; separate original cloth patch inserts for actual marks, brass ring moves to selected cell, exact hole labels and exterior contrast remain visible. No diagonal connectivity or real diagnosis.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-patch-hole-census name="sample"></sashiko-patch-hole-census>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-patch-hole-census/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-g.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-g.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-g/lineage.json) and [runtime derivative ledger](../../provenance/folio-g/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
