# Thread Color Splice

Ordered 24-unit thread segments with actual proportional color spans, split, recolor, adjacent merge and one-step undo.

![Original fictional textile stage](../../assets/sashiko-b-thread-color-splice.webp)

## Exact native contract

Ordered 1–6 segments, each positive integer length and tone indigo/linen/ochre; lengths sum exactly24. selected valid zero-based; boundaries returns actual cumulative totals including0 and24. Split selected length floor/ceil; mergeNext only adjacent same tone; recolor maintains length and order; one previous edit snapshot for undo (not part of form). Programmatic accepted value clears transient history.

Type: `{segments:{length:number;tone:"indigo"|"linen"|"ochre"}[];selected:number}`. Derived/action interface: `readonly canUndo:boolean;readonly boundaries:number[];splitSelected():boolean;mergeNext():boolean;recolorSelected(tone:"indigo"|"linen"|"ochre"):boolean;undoSplice():boolean;`. Programmatic valid state synchronizes canonical form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON; derived reading may round for display.

## Physical interaction

Native segment buttons or select choose actual segment, color select changes tone, Split/Merge/Undo commit the real sequence. Original independent guide follows midpoint and actual proportional CSS span width uses length/24. Illegal/no-op actions disabled or return false; native form retains canonical ordered segments. Reset 8/8/8 indigo/linen/ochre.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and mount `<sashiko-thread-color-splice name="sample"></sashiko-thread-color-splice>` inside a form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, native reset and reduced motion. Real original decoration has empty alternate text; readouts and native labels carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-thread-color-splice/index.html) after integration. No reuse/license/registry claim.

## Verification

[Source-model oracle](../../tests/model-b.mjs) checks actual isolated class state against independent expected arithmetic. [Native browser fixture](../../tests/browser-b.mjs) passed the actual hosted width/motion matrix at the exact Folio B source revision; see [verified evidence](../../docs/FOLIO-B.md). [Original art lineage](../../provenance/folio-b/lineage.json), [runtime derived art](../../provenance/folio-b/runtime-lineage.json) preserve exact original and optimized assets.
