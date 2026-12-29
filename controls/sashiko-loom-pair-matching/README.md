# Loom Pair Matching

Editable 4×4 toy compatibility matrix; exact maximum disjoint pairs with lexicographic tie rule and actual matched cord links.

![Original fictional textile stage](../../assets/sashiko-g-loom-pair-matching.webp)

## Exact native contract

16 compatibility flags row-major, mapping rows0–3 to columns0–3, each row at most one and each column at most one. Maximum cardinality, ties lexicographically smallest row assignment with null after every numeric column. assignment array, pairs row/col sorted by row, matchingSize. Reset compatible indexes0,1,4,6,9,10,15.

Type: `{cells:boolean[]}`. Derived/action interface: `readonly assignment:(number|null)[];readonly pairs:{row:number;col:number}[];readonly matchingSize:number;toggleEdge(row:number,col:number):boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native editable edge matrix, Clear compatibility, Allow all. Physical original brass tabs and actual SVG cords between matching endpoints only, matching edges highlighted. Not real job assignment, network routing or external allocation.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-loom-pair-matching name="sample"></sashiko-loom-pair-matching>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-loom-pair-matching/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-g.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-g.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-g/lineage.json) and [runtime derivative ledger](../../provenance/folio-g/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
