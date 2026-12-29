# Thread Weighted Quantile

Six ordered labeled toy sample categories with independent weights0–6 and percentile0–100, exact discrete quantile or null.

![Original fictional textile stage](../../assets/sashiko-i-thread-weighted-quantile.webp)

## Exact native contract

Six ordered category weights0–6, selected0–5, percentile0–100. Total/cumulative sums, nearest-rank threshold max(1,ceil(total*p/100)) for total>0, quantile first index cumulative≥threshold; both null at zero total. Reset [1,2,0,3,1,1], selected2,percentile50.

Type: `{weights:number[];selected:number;percentile:number}`. Derived/action interface: `readonly totalWeight:number;readonly cumulativeWeights:number[];readonly threshold:number|null;readonly quantileIndex:number|null;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native spool buttons and weight/percentile sliders; zero weight physical piece hidden, selected quantile brass ring moves to actual category. Clear weights null state, native reset. No inference, medical or financial advice.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-thread-weighted-quantile name="sample"></sashiko-thread-weighted-quantile>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-thread-weighted-quantile/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-i.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-i.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-i/lineage.json) and [runtime derivative ledger](../../provenance/folio-i/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
