# Notch Register Strips

Two independent original strips with actual discrete notch correspondence, signed offset and bounded match tolerance.

![Original fictional textile stage](../../assets/sashiko-b-notch-register-strips.webp)

## Exact native contract

Fixed marks first [10,35,60,85], second [15,35,65,90]. Offset integer−15..15, tolerance0–5; a match when |first−(second+offset)|≤tolerance. Actual distinct matched pairs include first/second index and signed delta. Wide mark spacing and low tolerance prevent duplicate exact candidate matches.

Type: `{offset:number;tolerance:number}`. Derived/action interface: `readonly matchingNotches:{first:number;second:number;delta:number}[];`. Programmatic valid state synchronizes canonical form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON; derived reading may round for display.

## Physical interaction

Native ranges update actual horizontal lower strip translation and highlighted native code notches, independent original raster strip on empty recess. Reset offset0/tolerance2. Local toy spacing only.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and mount `<sashiko-notch-register-strips name="sample"></sashiko-notch-register-strips>` inside a form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, native reset and reduced motion. Real original decoration has empty alternate text; readouts and native labels carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-notch-register-strips/index.html) after integration. No reuse/license/registry claim.

## Verification

[Source-model oracle](../../tests/model-b.mjs) checks actual isolated class state against independent expected arithmetic. [Native browser fixture](../../tests/browser-b.mjs) passed the actual hosted width/motion matrix at the exact Folio B source revision; see [verified evidence](../../docs/FOLIO-B.md). [Original art lineage](../../provenance/folio-b/lineage.json), [runtime derived art](../../provenance/folio-b/runtime-lineage.json) preserve exact original and optimized assets.
