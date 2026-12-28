# Spool Suffix Reservations

Six independent fictional capacity and reserve requests; suffix feasibility, signed slack and unmet units with later-index priority.

![Original fictional textile stage](../../assets/sashiko-f-spool-suffix-reservations.webp)

## Exact native contract

Exactly six capacities and six requests integers0–6. Request at i can draw capacity from same or later index only. suffixSlack[i] = sum capacities minus requests over i..5, feasible iff all suffixSlack nonnegative; minimumSlack numeric and constrainedSuffixes all tied minimizing indices. Process requests right to left, using available current/later capacity; unmetBySlot is actual later-first unmet request and totalUnmet sum. Selected0–5, reset capacities2,4,0,3,1,2 and requests1,1,2,1,2,2 selected4.

Type: `{capacities:number[];requests:number[];selected:number}`. Derived/action interface: `readonly suffixSlack:number[];readonly feasible:boolean;readonly minimumSlack:number;readonly constrainedSuffixes:number[];readonly unmetBySlot:number[];readonly totalUnmet:number;`. Programmatic valid assignment updates visual and canonical FormData silently; actual user actions emit composed bubbling native input/change as appropriate. Canonical FormData JSON, no external service.

## Physical interaction

Select native physical slot and edit two independent ranges. The independent spool grows with actual capacity, readout each slot has capacity/request/slack, brass marker follows selected slot, short suffix labels show shortage. Unlike simple prefix sums, feasibility and priority allocation explicitly distinguish request constraints. Fictional local capacity only, no actual reservations, inventory or finance.

## Standalone and accessibility

Import [index.js](index.js) as native ES module and mount `<sashiko-spool-suffix-reservations name="sample"></sashiko-spool-suffix-reservations>` inside a native form. Labeled native inputs and buttons, visible keyboard focus, disabled fieldset callback, native reset, independent state and reduced motion. Decorative original images have empty alternate text; native labels and readout carry actual state. [Types](index.d.ts), [API](API.md), [standalone form demo](../../demos/sashiko-spool-suffix-reservations/index.html) after integration. No reuse/license/registry grant.

## Verification

[Independent source model](../../tests/model-f.mjs) checks actual class domain state, [native browser fixture](../../tests/browser-f.mjs) prepared for real width/motion interaction. Hosted execution pending, no live claim. [Original art lineage](../../provenance/folio-f/lineage.json) and [runtime derivative ledger](../../provenance/folio-f/runtime-lineage.json) preserve exact source and separately measured optimized artwork.
