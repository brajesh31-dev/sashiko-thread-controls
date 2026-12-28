# Stitch Legend Cascade

Collection, panel and cell tone tokens resolve by nearest explicit ancestor with actual origin and clear override.

![Original fictional textile stage](../../assets/sashiko-e-stitch-legend-cascade.webp)

## Exact native contract

Exactly three levels [collection,panel,cell]; root must be indigo, linen or ochre; panel and cell may be null. The effective tone is the nearest explicit ancestor, selected index0–2, originLevel returns that ancestor index. Reset [indigo,null,ochre], selected2. Invalid roots and bad selectors are rejected.

Type: `{tones:["indigo"|"linen"|"ochre","indigo"|"linen"|"ochre"|null,"indigo"|"linen"|"ochre"|null];selected:number}`. Derived/action interface: `readonly resolvedTones:("indigo"|"linen"|"ochre")[];readonly originLevel:number;readonly effectiveTone:"indigo"|"linen"|"ochre";clearOverride():boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Select a physical linen level, choose a native override; clear local override re-exposes inheritance (disabled for root or already null). The detached brass origin tab follows actual origin level. A local token cascade is not real dye or textile advice.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-stitch-legend-cascade name="sample"></sashiko-stitch-legend-cascade>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-stitch-legend-cascade/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-e.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-e.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-e/lineage.json) and [runtime derivative ledger](../../provenance/folio-e/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
