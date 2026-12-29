# Motif Multiset Coverage API

Two independent 6-element arrays of symbols0–2; selected side required/offered and index0–5. Count per symbol; overlap min, missing required minus overlap, surplus offered minus overlap; coverage sum. Reset required[0,0,1,1,2,2], offered[0,1,1,1,2,2], offered0.

`value: {required:number[];offered:number[];side:"required"|"offered";selected:number}`

Derived/action: `readonly requiredCounts:number[];readonly offeredCounts:number[];readonly overlapCounts:number[];readonly missingCounts:number[];readonly surplusCounts:number[];readonly coverage:number;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native tokens select side/index; symbol select changes only current token; Swap trays exchanges arrays. Real original symbol tiles lift for first covered occurrence in each tray per tone. Order does not affect multiplicities, no alignment or real use.

See [source](index.js), [types](index.d.ts), [guide](README.md).
