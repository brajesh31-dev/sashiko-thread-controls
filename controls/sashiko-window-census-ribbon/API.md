# Window Census Ribbon API

Boolean array12. Width integer1–12, start integer0..12-width (rounded and clamped); windowCounts enumerates every possible nonwrapping contiguous window, count actual selected count, proportion = count/width, maxCount maximum, maxStarts all exact maximizing positions in ascending order. Reset marks [0,2,4,5,8,10], width4/start0.

`value: {cells:boolean[];width:number;start:number}`

Derived/action: `readonly windowCounts:number[];readonly count:number;readonly proportion:number;readonly maxCount:number;readonly maxStarts:number[];`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons toggle actual marks, range width and start, bounded Previous/Next. The separate hollow frame slides and spans the actual selected width, preserving view of included cells. Not cyclic sampling, global histogram or run length.

See [source](index.js), [types](index.d.ts), [guide](README.md).
