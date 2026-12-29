# Weft Coverage Depth

Six editable half-open integer bands across eight local toy columns; per-unit depth, exact depth histogram and maxima.

![Original fictional textile stage](../../assets/sashiko-i-weft-coverage-depth.webp)

## Exact native contract

Six independent half-open integer endpoints 0≤start≤end≤8; selected band0–5; inspected integer unit0–7. Depth number of bands covering each unit, histogram index0–6 exact number of units, maximumDepth and all maximumUnits. Reset [[0,3],[1,5],[4,7],[2,4],[6,8],[0,0]], selected0,unit2.

Type: `{bands:number[][];selected:number;unit:number}`. Derived/action interface: `readonly depth:number[];readonly depthHistogram:number[];readonly maximumDepth:number;readonly maximumUnits:number[];readonly inspectedDepth:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Band buttons select, native sliders edit endpoints with opposite end clamped on crossing, native unit slider shifts separate pointer. Original cloth strips extend to true normalized interval positions and empty bands hidden, no interval merge or practical measurement.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-weft-coverage-depth name="sample"></sashiko-weft-coverage-depth>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-weft-coverage-depth/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-i.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-i.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-i/lineage.json) and [runtime derivative ledger](../../provenance/folio-i/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
