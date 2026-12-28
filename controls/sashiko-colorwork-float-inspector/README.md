# Colorwork Float Inspector

Inspect a real editable local 4×6 two-tone chart along a row or column; exact run lengths, longest ties and threshold flags.

![Original fictional textile stage](../../assets/sashiko-c-colorwork-float-inspector.webp)

## Exact native contract

Fixed initial 4×6 boolean chart, editable toggles of true linen/false indigo. Axis row or column, line integer bound by axis, threshold1–6. Runs are maximal contiguous equal-tone cells; longestRun maximum length, longestTies all exact longest runs incl first, flaggedRuns strictly longer than threshold. lineCells reports actual canonical indices. Reset initial chart/row0/threshold2.

Type: `{cells:boolean[];axis:"row"|"column";line:number;threshold:number}`. Derived/action interface: `readonly lineCells:number[];readonly runs:{tone:boolean;start:number;end:number;length:number}[];readonly longestRun:number;readonly longestTies:{tone:boolean;start:number;end:number;length:number}[];readonly flaggedRuns:{tone:boolean;start:number;end:number;length:number}[];toggleCell(i:number):boolean;`. Programmatic valid state synchronizes canonical native form and visual state without synthetic user input. Genuine native actions emit composed bubbling input/change as appropriate. Canonical native form stores JSON, not formatted readout.

## Physical interaction

Native editable chart buttons, axis select and line/threshold ranges update actual selected line, longest first run and flags; floating original marker aligns to the earliest longest run, orientation changes for column. Text readout gives longest/ties/flags and pressed/accessibility labels represent tone. No actual weaving guidance or real-world material claims.

## Standalone source and accessibility

Import [index.js](index.js) as a native ES module and use `<sashiko-colorwork-float-inspector name="sample"></sashiko-colorwork-float-inspector>` in a native form. Labeled native controls and visible keyboard focus, independent instance state, disabled fieldset callback, reset and reduced motion. Decorative original images have empty alternate text; native labels and readouts carry actual state. See [types](index.d.ts), [API contract](API.md) and [standalone form demo](../../demos/sashiko-colorwork-float-inspector/index.html) after integration. No reuse/license/registry grant.

## Verification

[Source-model oracle](../../tests/model-c.mjs) independently checks actual isolated model state against expected arithmetic. [Native browser fixture](../../tests/browser-c.mjs) is prepared for actual width/motion matrix, not a hosted pass claim. [Original art lineage](../../provenance/folio-c/lineage.json) and [runtime derived art](../../provenance/folio-c/runtime-lineage.json) preserve exact original and optimized assets.
