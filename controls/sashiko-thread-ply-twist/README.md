# Thread Ply Twist

Two actual sinusoidal graphic strands with signed turns, phase and computed internal crossing coordinates.

![Original fictional textile stage](../../assets/sashiko-b-thread-ply-twist.webp)

## Exact native contract

Integer turns0–4, phase normalized0–359, direction left/right. Two graphic strands are sinusoids symmetric around y20; phase and signed rate determine actual internal crossing positions where angle=kπ, endpoints excluded. Zero turns has no discrete crossings.

Type: `{turns:number;phase:number;direction:"left"|"right"}`. Derived/action interface: `readonly crossingPositions:number[];`. Programmatic valid state synchronizes canonical form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON; derived reading may round for display.

## Physical interaction

Native ranges and direction select repaint literal SVG paths and markers; separate original knob rotates according to phase. No motor, real twisting, pressure or physics claim. Reset2 turns/phase0/right.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and mount `<sashiko-thread-ply-twist name="sample"></sashiko-thread-ply-twist>` inside a form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, native reset and reduced motion. Real original decoration has empty alternate text; readouts and native labels carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-thread-ply-twist/index.html) after integration. No reuse/license/registry claim.

## Verification

[Source-model oracle](../../tests/model-b.mjs) checks actual isolated class state against independent expected arithmetic. [Native browser fixture](../../tests/browser-b.mjs) passed the actual hosted width/motion matrix at the exact Folio B source revision; see [verified evidence](../../docs/FOLIO-B.md). [Original art lineage](../../provenance/folio-b/lineage.json), [runtime derived art](../../provenance/folio-b/runtime-lineage.json) preserve exact original and optimized assets.
