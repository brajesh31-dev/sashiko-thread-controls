# Colorwork Float Inspector API

Fixed initial 4×6 boolean chart, editable toggles of true linen/false indigo. Axis row or column, line integer bound by axis, threshold1–6. Runs are maximal contiguous equal-tone cells; longestRun maximum length, longestTies all exact longest runs incl first, flaggedRuns strictly longer than threshold. lineCells reports actual canonical indices. Reset initial chart/row0/threshold2.

`value: {cells:boolean[];axis:"row"|"column";line:number;threshold:number}`

Derived/action: `readonly lineCells:number[];readonly runs:{tone:boolean;start:number;end:number;length:number}[];readonly longestRun:number;readonly longestTies:{tone:boolean;start:number;end:number;length:number}[];readonly flaggedRuns:{tone:boolean;start:number;end:number;length:number}[];toggleCell(i:number):boolean;`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native editable chart buttons, axis select and line/threshold ranges update actual selected line, longest first run and flags; floating original marker aligns to the earliest longest run, orientation changes for column. Text readout gives longest/ties/flags and pressed/accessibility labels represent tone. No actual weaving guidance or real-world material claims.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
