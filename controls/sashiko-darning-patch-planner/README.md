# Darning Patch Planner

Place up to three distinct 2×2 patch overlays on a fixed toy defect grid; actual overlapping coverage and reversible last placement.

![Original fictional textile stage](../../assets/sashiko-c-darning-patch-planner.webp)

## Exact native contract

Fixed fictional defect cells [0,1,5,6,9,10,14] in 4×4. Canonical anchors max3 unique row/col0..2, draft row/col same bound. Each covers exact 2×2 cells, counts may overlap; repairedCount counts only distinct marked defects with coverage>0; overlapCount counts all cells with >1 patch. Reset no anchors/draft0,0.

Type: `{anchors:{row:number;col:number}[];draft:{row:number;col:number}}`. Derived/action interface: `readonly coverageCounts:number[];readonly repairedCount:number;readonly overlapCount:number;placePatch():boolean;removeLastPatch():boolean;`. Programmatic valid state synchronizes canonical native form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON, not formatted readout.

## Physical interaction

Native draft selects move preview; Place commits a separate original raster patch, duplicate/limit rejected, Remove last reverses only latest anchor and leaves earlier coverage. Actual count grid remains readable atop raster layers, original patch images do not become painted static cards. No actual cloth repair or advice.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and use `<sashiko-darning-patch-planner name="sample"></sashiko-darning-patch-planner>` in a native form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, reset and reduced motion. Decorative original images have empty alternate text; native labels and readouts carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-darning-patch-planner/index.html) after integration. No reuse/license/registry grant.

## Verification

[Source-model oracle](../../tests/model-c.mjs) independently checks actual isolated model state against expected arithmetic. [Native browser fixture](../../tests/browser-c.mjs) is prepared for actual width/motion matrix, not a hosted pass claim. [Original art lineage](../../provenance/folio-c/lineage.json) and [runtime derived art](../../provenance/folio-c/runtime-lineage.json) preserve exact original and optimized assets.
