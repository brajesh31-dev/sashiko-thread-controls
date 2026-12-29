# Loom Missing-Link Certificate

Six labeled optional directed arcs between three toy symbols; exact complete-use ordered witness or no solution.

![Original fictional textile stage](../../assets/sashiko-i-loom-missing-link-certificate.webp)

## Exact native contract

Six directed labeled arcs (pairs0–2), enabled Boolean flags, selected0–5. Degree balance outgoing minus incoming. Complete-use trail is lexicographically first sequence of enabled arc indices with matching successive endpoints, null if none, [] if empty. Loops and repeated arcs distinct. Reset [[0,1],[1,2],[2,0],[0,1],[1,0],[2,2]], all enabled, selected0.

Type: `{arcs:number[][];enabled:boolean[];selected:number}`. Derived/action interface: `readonly activeCount:number;readonly degreeBalance:number[];readonly trail:number[]|null;readonly hasTrail:boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native arc buttons choose active label, from/to selects edit endpoints, Toggle arc use includes/excludes. Original symbol tags lift in the witness, brass ring selects actual tile, witness receipt orders labels. No practical routing or deployment.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-loom-missing-link-certificate name="sample"></sashiko-loom-missing-link-certificate>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-loom-missing-link-certificate/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-i.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-i.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-i/lineage.json) and [runtime derivative ledger](../../provenance/folio-i/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
