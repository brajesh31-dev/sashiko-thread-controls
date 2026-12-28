# Miter Border Sampler

Actual inset border area and two distinct corner seam geometries on an original fictional rectangular cloth.

![Original fictional textile stage](../../assets/sashiko-b-miter-border-sampler.webp)

## Exact native contract

Fictional outer rectangle100×80, inset0–25, corner miter/square. innerArea=(100−2*inset)*(80−2*inset), borderArea=8000−innerArea. Corner selection changes exact drawn path, not area.

Type: `{inset:number;corner:"miter"|"square"}`. Derived/action interface: `readonly innerArea:number;readonly borderArea:number;`. Programmatic valid state synchronizes canonical form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON; derived reading may round for display.

## Physical interaction

Native range shifts four separately oriented original corner clamps and actual SVG border; select alternate diagonal/square seam path. Reset inset10/miter. No real tailoring procedure.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and mount `<sashiko-miter-border-sampler name="sample"></sashiko-miter-border-sampler>` inside a form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, native reset and reduced motion. Real original decoration has empty alternate text; readouts and native labels carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-miter-border-sampler/index.html) after integration. No reuse/license/registry claim.

## Verification

[Source-model oracle](../../tests/model-b.mjs) checks actual isolated class state against independent expected arithmetic. [Native browser fixture](../../tests/browser-b.mjs) passed the actual hosted width/motion matrix at the exact Folio B source revision; see [verified evidence](../../docs/FOLIO-B.md). [Original art lineage](../../provenance/folio-b/lineage.json), [runtime derived art](../../provenance/folio-b/runtime-lineage.json) preserve exact original and optimized assets.
