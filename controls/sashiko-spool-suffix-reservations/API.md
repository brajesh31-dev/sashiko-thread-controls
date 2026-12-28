# Spool Suffix Reservations API

Exactly six capacities and six requests integers0–6. Request at i can draw capacity from same or later index only. suffixSlack[i] = sum capacities minus requests over i..5, feasible iff all suffixSlack nonnegative; minimumSlack numeric and constrainedSuffixes all tied minimizing indices. Process requests right to left, using available current/later capacity; unmetBySlot is actual later-first unmet request and totalUnmet sum. Selected0–5, reset capacities2,4,0,3,1,2 and requests1,1,2,1,2,2 selected4.

`value: {capacities:number[];requests:number[];selected:number}`

Derived/action: `readonly suffixSlack:number[];readonly feasible:boolean;readonly minimumSlack:number;readonly constrainedSuffixes:number[];readonly unmetBySlot:number[];readonly totalUnmet:number;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Select native physical slot and edit two independent ranges. The independent spool grows with actual capacity, readout each slot has capacity/request/slack, brass marker follows selected slot, short suffix labels show shortage. Unlike simple prefix sums, feasibility and priority allocation explicitly distinguish request constraints. Fictional local capacity only, no actual reservations, inventory or finance.

See [source](index.js), [types](index.d.ts), [guide](README.md).
