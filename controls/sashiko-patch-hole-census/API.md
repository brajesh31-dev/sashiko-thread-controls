# Patch Hole Census API

16 Boolean marked cells, row-major selected0–15, mode inspect/mark. False cells connect only by shared four-neighbor edges; every empty component touching border belongs to outside. Enclosed components labeled1 onward by smallest member, sorted cells and exact size; holes, outsideCells, holeCount, holeArea; selectedRegion marked/outside/hole-n. Reset marks0,1,2,4,6,8,9,10; selected5 inspect.

`value: {cells:boolean[];selected:number;mode:"inspect"|"mark"}`

Derived/action: `readonly outsideCells:number[];readonly holes:{label:number;cells:number[];size:number}[];readonly holeCount:number;readonly holeArea:number;readonly selectedRegion:string;toggleCell(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell inspection or mark, Toggle selected, Clear marks; separate original cloth patch inserts for actual marks, brass ring moves to selected cell, exact hole labels and exterior contrast remain visible. No diagonal connectivity or real diagnosis.

See [source](index.js), [types](index.d.ts), [guide](README.md).
