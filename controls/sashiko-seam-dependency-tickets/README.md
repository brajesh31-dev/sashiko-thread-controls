# Seam Dependency Tickets

Four fictional tickets complete when prerequisites hold and revoke with deterministic downstream invalidation.

![Original fictional textile stage](../../assets/sashiko-e-seam-dependency-tickets.webp)

## Exact native contract

Four Boolean completion flags; selected0–3. Fixed parents A and B precede C, B precedes D. Assignment rejects completed children lacking valid prerequisites. Complete succeeds only ready; revoke sets selected false and deterministically invalidates later dependent completions. Reset all false selected0.

Type: `{completed:boolean[];selected:number}`. Derived/action interface: `readonly ticketStates:("done"|"ready"|"blocked")[];readonly readyTickets:number[];completeSelected():boolean;revokeSelected():boolean;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Native ticket buttons choose, Complete and Revoke enable only according to real readiness. Original independent linen ticket inserts move down for blocked and lift for done. No external action, actual workflow, communication or scheduling.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-seam-dependency-tickets name="sample"></sashiko-seam-dependency-tickets>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-seam-dependency-tickets/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-e.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-e.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-e/lineage.json) and [runtime derivative ledger](../../provenance/folio-e/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
