# Motif Phase Register

Align two actual repeating graphic motif strips; normalized phase and nearest signed alignment are derived from one period.

![Original fictional textile stage](../../assets/sashiko-b-motif-phase-register.webp)

## Exact native contract

Integer phase normalized modulo20 (negative inputs wrap). One fixed period20, nearest signed alignmentDelta is −phase for phase≤10, otherwise20−phase; zero returns zero, tie at10 returns−10. distance is its absolute value.

Type: `{phase:number}`. Derived/action interface: `readonly alignmentDelta:number;readonly distance:number;`. Programmatic valid state synchronizes canonical form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON; derived reading may round for display.

## Physical interaction

Native range, Shift−1/Shift+1 wrap and Align sets0. Lower separate raster fabric motion translates actual phase while vector motif moves through the same normalized offset; the upper strip remains fixed. No actual historical motif design or garment claim. Reset phase7.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and mount `<sashiko-motif-phase-register name="sample"></sashiko-motif-phase-register>` inside a form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, native reset and reduced motion. Real original decoration has empty alternate text; readouts and native labels carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-motif-phase-register/index.html) after integration. No reuse/license/registry claim.

## Verification

[Source-model oracle](../../tests/model-b.mjs) checks actual isolated class state against independent expected arithmetic. [Native browser fixture](../../tests/browser-b.mjs) passed the actual hosted width/motion matrix at the exact Folio B source revision; see [verified evidence](../../docs/FOLIO-B.md). [Original art lineage](../../provenance/folio-b/lineage.json), [runtime derived art](../../provenance/folio-b/runtime-lineage.json) preserve exact original and optimized assets.
