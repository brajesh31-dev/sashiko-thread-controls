# Seam Dependency Tickets API

Four Boolean completion flags; selected0–3. Fixed parents A and B precede C, B precedes D. Assignment rejects completed children lacking valid prerequisites. Complete succeeds only ready; revoke sets selected false and deterministically invalidates later dependent completions. Reset all false selected0.

`value: {completed:boolean[];selected:number}`

Derived/action: `readonly ticketStates:("done"|"ready"|"blocked")[];readonly readyTickets:number[];completeSelected():boolean;revokeSelected():boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native ticket buttons choose, Complete and Revoke enable only according to real readiness. Original independent linen ticket inserts move down for blocked and lift for done. No external action, actual workflow, communication or scheduling.

See [source](index.js), [types](index.d.ts), [guide](README.md).
