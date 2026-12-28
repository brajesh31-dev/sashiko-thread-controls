# Chart Reading Shuttle

Actual row-first and serpentine traversal of a fixed 4×4 symbolic textile chart, moving shuttle and exact coordinate.

![Original fictional textile stage](../../assets/sashiko-c-chart-reading-shuttle.webp)

## Exact native contract

Fixed sixteen abstract A/B/C cells in four rows. Mode straight rows or serpentine (odd zero-based rows reverse); ordinal integer0–15, coordinate exact zero-based row/col plus actual symbol, traversal complete ordered sequence. Reset serpentine/index5.

Type: `{mode:"straight"|"serpentine";index:number}`. Derived/action interface: `readonly coordinate:{row:number;col:number;symbol:string};readonly traversal:string[];`. Programmatic valid state synchronizes canonical native form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON, not formatted readout.

## Physical interaction

Native mode select, ordinal range, Previous/Next bounds, actual native chart buttons choose that cell’s exact inverse ordinal. Original shuttle pointer moves to the selected real chart cell; selected pressed state and accessible labels announce position. No actual textile notation or instructions.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and use `<sashiko-chart-reading-shuttle name="sample"></sashiko-chart-reading-shuttle>` in a native form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, reset and reduced motion. Decorative original images have empty alternate text; native labels and readouts carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-chart-reading-shuttle/index.html) after integration. No reuse/license/registry grant.

## Verification

[Source-model oracle](../../tests/model-c.mjs) independently checks actual isolated model state against expected arithmetic. [Native browser fixture](../../tests/browser-c.mjs) is prepared for actual width/motion matrix, not a hosted pass claim. [Original art lineage](../../provenance/folio-c/lineage.json) and [runtime derived art](../../provenance/folio-c/runtime-lineage.json) preserve exact original and optimized assets.
