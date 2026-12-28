# Patch Edge Match Tray

Four original cloth tiles rotate independently; actual fixed neighbor edge-signature equality and seam matches, no auto solver.

![Original fictional textile stage](../../assets/sashiko-d-patch-edge-match-tray.webp)

## Exact native contract

Four fixed independent tiles, each clockwise quarter-turn0–3, selected index0–3. Edge signatures north/east/south/west rotate with tile. Exactly four internal adjacency comparisons; edge equality yields matchCount. Reset all orientations0 and selected0 (all four seams match).

Type: `{turns:number[];selected:number}`. Derived/action interface: `readonly edgeSignatures:number[][];readonly seams:{first:number;firstSide:number;second:number;secondSide:number;match:boolean}[];readonly matchCount:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native tile buttons/select choose, clock/counterclockwise buttons rotate original raster and corner code marker; exact visible edge symbols and matched seam flags update. No automated solver or real textile compatibility claim.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-patch-edge-match-tray name="sample"></sashiko-patch-edge-match-tray>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-patch-edge-match-tray/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-d.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-d.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-d/lineage.json) and [runtime derivative ledger](../../provenance/folio-d/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
