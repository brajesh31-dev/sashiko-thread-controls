# Selvedge Sampling Rail

Select every kth fixed slot with a phase offset; actual selected indices, sample count and moving inspection pin.

![Original fictional textile stage](../../assets/sashiko-c-selvedge-sampling-rail.webp)

## Exact native contract

Twelve fixed abstract slots0–11; step integer1–6, offset integer0..step−1, selected sampled ordinal bounded. sampledIndices enumerates offset+n*step within12; selectedIndex obtains actual slot. Reset step3/offset1/selected0.

Type: `{step:number;offset:number;selected:number}`. Derived/action interface: `readonly sampledIndices:number[];readonly selectedIndex:number;`. Programmatic valid state synchronizes canonical native form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON, not formatted readout.

## Physical interaction

Native step/offset ranges reset selected ordinal; Previous/Next disabled at actual bounds. Selected index pin moves to actual sampled slot; accessible labels distinguish all, sampled and current. No real sampling or statistical inference protocol.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and use `<sashiko-selvedge-sampling-rail name="sample"></sashiko-selvedge-sampling-rail>` in a native form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, reset and reduced motion. Decorative original images have empty alternate text; native labels and readouts carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-selvedge-sampling-rail/index.html) after integration. No reuse/license/registry grant.

## Verification

[Source-model oracle](../../tests/model-c.mjs) independently checks actual isolated model state against expected arithmetic. [Native browser fixture](../../tests/browser-c.mjs) is prepared for actual width/motion matrix, not a hosted pass claim. [Original art lineage](../../provenance/folio-c/lineage.json) and [runtime derived art](../../provenance/folio-c/runtime-lineage.json) preserve exact original and optimized assets.
