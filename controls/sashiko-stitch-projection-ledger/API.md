# Stitch Projection Ledger API

Sixteen Boolean marks; row/column targets four integers0–4 each, selected row and column0–3. Marginal counts and independently computed deltas actual minus target; crossingMarked returns actual selected cell. Reset marks0,1,5,6,10,15, targets all2, row1,column1.

`value: {cells:boolean[];rowTargets:number[];columnTargets:number[];row:number;column:number}`

Derived/action: `readonly rowCounts:number[];readonly columnCounts:number[];readonly rowDeltas:number[];readonly columnDeltas:number[];readonly crossingMarked:boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native row/column marginal buttons choose crossing, cell buttons toggle mark and update crossing. Two independent target sliders, Clear marks and reset. Original brass ring tracks intersection, rust highlights marked cells in excess rows or columns, not a repair solver.

See [source](index.js), [types](index.d.ts), [guide](README.md).
