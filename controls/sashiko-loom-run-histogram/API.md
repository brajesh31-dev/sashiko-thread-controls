# Loom Run Histogram API

Twelve Boolean tone cells; selected run ordinal clamped to maximal runs. All maximal contiguous same-tone runs, no wrap, inclusive start/end, exact length-frequency array length13; reset [true,true,false,false,false,true,false,false,true,true,true,false], selected0.

`value: {cells:boolean[];selected:number}`

Derived/action: `readonly runs:{start:number;end:number;length:number;tone:boolean}[];readonly histogram:number[];readonly selectedRun:{start:number;end:number;length:number;tone:boolean};`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons toggle tone; previous/next navigate witness, Invert tones preserves boundaries and histogram, Reset exact. Original pointer physically spans selected run and tile color follows state; not a craft instruction or period detector.

See [source](index.js), [types](index.d.ts), [guide](README.md).
