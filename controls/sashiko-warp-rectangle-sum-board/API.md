# Warp Rectangle Sum Board API

Sixteen row-major integers −4 to4, corners a/b and selected index0–15, corner placement a or b. Inclusive bounds independent of corner order, exact coveredCells/rectangleArea/rectangleSum. Reset [1,2,0,-1,2,3,-2,0,1,0,4,-3,0,2,1,1], a0,b5,selected5,b.

`value: {cells:number[];a:number;b:number;selected:number;corner:"a"|"b"}`

Derived/action: `readonly rectangle:{top:number;bottom:number;left:number;right:number;width:number;height:number};readonly coveredCells:number[];readonly rectangleArea:number;readonly rectangleSum:number;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Buttons place chosen corner and select cell; slider changes selected integer, Swap corners retains exact bounds and sum. Original indigo and flax inserts visually distinguish included samples; signed sum belongs only to toy chart, not fabric measurements.

See [source](index.js), [types](index.d.ts), [guide](README.md).
