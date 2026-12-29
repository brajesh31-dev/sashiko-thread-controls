# Selvedge Balance Marker

Six editable signed toy values, all legal nonempty prefix/suffix equal-sum cut positions and exact selected balance.

![Original fictional textile stage](../../assets/sashiko-i-selvedge-balance-marker.webp)

## Exact native contract

Six signed integers −4..4, selected0–5, cut1–5. All legal nonempty prefix and suffix totals; equalCuts includes every exact equal-sum split, selected left/right totals and difference. Reset [2,-1,1,2,-2,2], selected0,cut3.

Type: `{values:number[];selected:number;cut:number}`. Derived/action interface: `readonly prefixTotals:number[];readonly suffixTotals:number[];readonly equalCuts:number[];readonly leftTotal:number;readonly rightTotal:number;readonly difference:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native bobbin selection, value slider, cut buttons and Zero values. Actual brass ring marks cut, prefix/suffix strips size follows magnitude, equal cuts independently labeled; no physical force model or allocation advice.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-selvedge-balance-marker name="sample"></sashiko-selvedge-balance-marker>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-selvedge-balance-marker/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-i.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-i.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-i/lineage.json) and [runtime derivative ledger](../../provenance/folio-i/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
