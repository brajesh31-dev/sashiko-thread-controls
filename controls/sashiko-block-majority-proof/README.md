# Block Majority Proof

Editable local 6×6 two-tone chart maps each non-overlapping 2×2 block into one real 3×3 majority cell, configurable ties.

![Original fictional textile stage](../../assets/sashiko-d-block-majority-proof.webp)

## Exact native contract

Editable 36 Boolean cells in 6×6, tie Boolean false Indigo/true Linen, selected block0–8. Each independent 2×2 block supplies four canonical indices, count true, ties at2, output true if >2 or tie and Linen policy. Nine output booleans, exact tieCount. Reset original mod3 chart, Indigo tie, block0.

Type: `{cells:boolean[];tie:boolean;block:number}`. Derived/action interface: `readonly blocks:{indices:number[];count:number;tie:boolean;output:boolean}[];readonly outputGrid:boolean[];readonly tieCount:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native input chart buttons toggle actual local tone and select containing block; output block buttons select inspection frame; tie native select resolves actual tied output. Independent original frame moves over real 2×2 region. No real image reconstruction or textile making instructions.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-block-majority-proof name="sample"></sashiko-block-majority-proof>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-block-majority-proof/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-d.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-d.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-d/lineage.json) and [runtime derivative ledger](../../provenance/folio-d/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
