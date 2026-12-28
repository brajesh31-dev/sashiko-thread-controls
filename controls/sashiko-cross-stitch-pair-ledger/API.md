# Cross-Stitch Pair Ledger API

Sixteen numeric bit masks0–3; bit1 rising, bit2 falling, selected diagonal0 or1, cell0–15. Empty0, single1 or2, cross3. Toggle XORs exactly active bit and selects cell. Reset all0, rising, first cell.

`value: {cells:number[];diagonal:0|1;selected:number}`

Derived/action: `readonly emptyCount:number;readonly singleCount:number;readonly crossCount:number;toggleDiagonal(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell toggles, diagonal select and Clear chart. Actual independent overlaid strokes show stored bits, separate original shuttle moves toward selected cell and orientation; other diagonal remains preserved. Fictional diagram only.

See [source](index.js), [types](index.d.ts), [guide](README.md).
