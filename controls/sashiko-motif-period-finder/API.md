# Motif Period Finder API

Editable Boolean array12, exact smallest period among divisors [1,2,3,4,6,12] for which all cells equal cell[i mod p]. repeats=12/p, groups exact contiguous sequences. Constant gives1, nonperiodic gives12. Reset original three-symbol pattern repeated four times.

`value: {cells:boolean[]}`

Derived/action: `readonly period:number;readonly repeats:number;readonly groups:boolean[][];toggleCell(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons toggle, Two-symbol example and Constant example set harmless toy sequences. Actual boundary marks and original detached tab follow detected period, with exact grouping flags. Distinct from motif phase registration and run-length encoding.

See [source](index.js), [types](index.d.ts), [guide](README.md).
