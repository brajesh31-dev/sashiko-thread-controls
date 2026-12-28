# Parity Chart Proof

Editable fictional 4×4 Boolean chart, exact row/column parity flags and intersection candidate only when one odd row and column.

![Original fictional textile stage](../../assets/sashiko-d-parity-chart-proof.webp)

## Exact native contract

Editable Boolean array16. Row and column odd parity flags independently count mark parity, oddRows and oddColumns zero-based; candidate object only when exactly one odd row and one odd column. Candidate is a flagged intersection, never proof of error, diagnosis or correction. Multiple changes can cancel. Reset fixed chart with even parity.

Type: `{cells:boolean[]}`. Derived/action interface: `readonly rowParity:boolean[];readonly columnParity:boolean[];readonly oddRows:number[];readonly oddColumns:number[];readonly candidate:{row:number;col:number}|null;toggleCell(i:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native cell buttons toggle chart, Clear chart and One mark example set harmless toy states. Actual row/column flags show O/E and original cursor appears only for candidate, no security/system significance. No repair recommendation.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-parity-chart-proof name="sample"></sashiko-parity-chart-proof>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-parity-chart-proof/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-d.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-d.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-d/lineage.json) and [runtime derivative ledger](../../provenance/folio-d/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
