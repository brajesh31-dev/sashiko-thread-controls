# Motif Legend Key

Change a symbol’s visual interpretation without changing its fixed chart identity; actual mapped glyph counts and original index tab.

![Original fictional textile stage](../../assets/sashiko-c-motif-legend-key.webp)

## Exact native contract

Fixed 12 abstract symbol cells, each A/B/C. Mapping each independent enum dash/cross/dot permits same glyph for multiple symbols. selected A/B/C records last chosen map. glyphChart returns actual mapped cells, glyphCounts recomputes all three counts; original symbols never changed. Reset A dash/B cross/C dot, selected A.

Type: `{mapping:{A:"dash"|"cross"|"dot";B:"dash"|"cross"|"dot";C:"dash"|"cross"|"dot"};selected:"A"|"B"|"C"}`. Derived/action interface: `readonly glyphChart:string[];readonly glyphCounts:{dash:number;cross:number;dot:number};`. Programmatic valid state synchronizes canonical native form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON, not formatted readout.

## Physical interaction

Three native selects choose mapping and cause actual displayed glyphs and accessible labels to update. Original index marker follows edited symbol, and matching source-symbol cells highlighted even when glyphs match other symbols. No traditional or historical pattern claim.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and use `<sashiko-motif-legend-key name="sample"></sashiko-motif-legend-key>` in a native form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, reset and reduced motion. Decorative original images have empty alternate text; native labels and readouts carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-motif-legend-key/index.html) after integration. No reuse/license/registry grant.

## Verification

[Source-model oracle](../../tests/model-c.mjs) independently checks actual isolated model state against expected arithmetic. [Native browser fixture](../../tests/browser-c.mjs) is prepared for actual width/motion matrix, not a hosted pass claim. [Original art lineage](../../provenance/folio-c/lineage.json) and [runtime derived art](../../provenance/folio-c/runtime-lineage.json) preserve exact original and optimized assets.
