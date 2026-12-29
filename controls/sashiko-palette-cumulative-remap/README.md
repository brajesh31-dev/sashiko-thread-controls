# Palette Cumulative Remap

Six independently bounded toy population bins; cumulative counts and floor-mapped monotonic levels, null mapping if total zero.

![Original fictional textile stage](../../assets/sashiko-g-palette-cumulative-remap.webp)

## Exact native contract

Six counts integers0–6, selected0–5. Cumulative counts are nondecreasing sums; totalPopulation sum. mappedLevels floor(5*cumulative/total) for every bin, null for total0; selectedLevel corresponding value. Reset [1,2,0,3,1,2], selected3.

Type: `{counts:number[];selected:number}`. Derived/action interface: `readonly totalPopulation:number;readonly cumulativeCounts:number[];readonly mappedLevels:(number|null)[];readonly selectedLevel:number|null;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native slot chooses active count, slider modifies population; actual original linen swatch scales horizontally with count and changes graphic tone based on mapped level, independent brass marker tracks selected bin. Not image processing, calibrated colors, actual pigment or material science.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-palette-cumulative-remap name="sample"></sashiko-palette-cumulative-remap>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-palette-cumulative-remap/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-g.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-g.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-g/lineage.json) and [runtime derivative ledger](../../provenance/folio-g/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
