# Defect Region Inspector

Actual 4-neighbor connected region labeling of a fictional editable 4×4 marked chart, deterministic sizes/ties and selected region.

![Original fictional textile stage](../../assets/sashiko-d-defect-region-inspector.webp)

## Exact native contract

Editable Boolean array16, selected region ordinal integer or null, clamped to existing components. Four-neighbor connectivity only, diagonal not connected. Deterministic label=scan order of smallest marked cell, each cells list sorted; largestSize0 for empty and largestTies all labels with exact max. selectedRegion is defensive computed record. Reset fixed three-region pattern.

Type: `{cells:boolean[];selected:number|null}`. Derived/action interface: `readonly regions:{label:number;cells:number[];size:number}[];readonly largestSize:number;readonly largestTies:number[];readonly selectedRegion:{label:number;cells:number[];size:number}|null;toggleCell(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell buttons toggle local mask; native region select inspects a specific region; Clear all and reset. Actual original ring aligns to first selected region cell, largest ties flagged. No actual diagnosis, defect detection from real fabric, repair recommendation or routing.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-defect-region-inspector name="sample"></sashiko-defect-region-inspector>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-defect-region-inspector/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-d.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-d.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-d/lineage.json) and [runtime derivative ledger](../../provenance/folio-d/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
