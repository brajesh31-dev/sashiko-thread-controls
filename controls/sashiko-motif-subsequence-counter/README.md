# Motif Subsequence Counter

Eight editable source symbols and three editable pattern symbols; exact indexed non-contiguous subsequence count and per-prefix DP.

![Original fictional textile stage](../../assets/sashiko-i-motif-subsequence-counter.webp)

## Exact native contract

Eight source tokens0–2, three pattern tokens0–2, side source/pattern, selected index within side, witness ordinal bounded to actual count. DP row0 [1,0,0,0]; extend by previous row when token matches next pattern position. Witnesses increasing triples lexicographic, count exact even repeated symbols, null absent. Reset source[0,1,0,2,1,0,2,1],pattern[0,1,2],source0,witness0.

Type: `{source:number[];pattern:number[];side:"source"|"pattern";selected:number;witness:number}`. Derived/action interface: `readonly dpRows:number[][];readonly subsequenceCount:number;readonly witnesses:number[][];readonly selectedWitness:number[]|null;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native source/pattern buttons choose index, select changes actual token, previous/next chooses indexed witness. Original source tiles rise for matching index tuple, distinct from unordered multiset. No real text ingestion.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-motif-subsequence-counter name="sample"></sashiko-motif-subsequence-counter>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-motif-subsequence-counter/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-i.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-i.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-i/lineage.json) and [runtime derivative ledger](../../provenance/folio-i/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
