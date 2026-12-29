# Stitch Prefix Failure Board

Eight editable symbols; longest proper prefix that is suffix at each ending index, selected literal border and failure chain.

![Original fictional textile stage](../../assets/sashiko-i-stitch-prefix-failure-board.webp)

## Exact native contract

Eight tokens0–2, selected ending index0–7. Standard literal prefix function: longest proper prefix equal to suffix of tokens ending at each position. selectedBorder exact and failureChain descending nonzero lengths. Reset [0,1,0,1,0,2,0,1] selected4.

Type: `{tokens:number[];selected:number}`. Derived/action interface: `readonly failureLengths:number[];readonly selectedBorder:number;readonly failureChain:number[];`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native token buttons select prefix, token symbol select updates single cell, previous/next navigate. Original tags indicate prefix and suffix, brass marker spans actual suffix, no external string search or code execution.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-stitch-prefix-failure-board name="sample"></sashiko-stitch-prefix-failure-board>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-stitch-prefix-failure-board/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-i.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-i.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-i/lineage.json) and [runtime derivative ledger](../../provenance/folio-i/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
