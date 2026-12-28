# Nested Stitch Expansion Card

Two fixed symbolic groups and independent repeat counts expand into a real finite sequence of original textile tokens.

![Original fictional textile stage](../../assets/sashiko-c-nested-stitch-expansion-card.webp)

## Exact native contract

Fixed groups AB and C. Integers first,second,outer1–3. blockLength=2*first+second; expanded repeats literal AB first times, C second times, then entire block outer times, max27. Reset first2/second1/outer2.

Type: `{first:number;second:number;outer:number}`. Derived/action interface: `readonly blockLength:number;readonly expanded:string[];`. Programmatic valid state synchronizes canonical native form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON, not formatted readout.

## Physical interaction

Three native ranges edit actual count of individual original token tiles, each glyph shown and first of each block marked, all unused tokens hidden. No arbitrary parser, dynamic execution or authentic textile instructions.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and use `<sashiko-nested-stitch-expansion-card name="sample"></sashiko-nested-stitch-expansion-card>` in a native form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, reset and reduced motion. Decorative original images have empty alternate text; native labels and readouts carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-nested-stitch-expansion-card/index.html) after integration. No reuse/license/registry grant.

## Verification

[Source-model oracle](../../tests/model-c.mjs) independently checks actual isolated model state against expected arithmetic. [Native browser fixture](../../tests/browser-c.mjs) is prepared for actual width/motion matrix, not a hosted pass claim. [Original art lineage](../../provenance/folio-c/lineage.json) and [runtime derived art](../../provenance/folio-c/runtime-lineage.json) preserve exact original and optimized assets.
