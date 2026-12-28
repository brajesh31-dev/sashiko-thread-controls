# Motif Permutation Rank API

Order exactly four unique integers0–3, selected position0–3. Rank from lexicographic A–D order is integer0–23; rank seek rounds/clamps and returns canonical unique permutation; adjacent swap selects moved position and rejects boundary. Reset [0,1,2,3], selected0.

`value: {order:number[];selected:number}`

Derived/action: `readonly rank:number;seekRank(n:number):boolean;swapSelected(delta:-1|1):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Each identity is a separate original raster tile, actual position responds to ranking; native range selects rank and Swap left/right reversibly move selected position. No asset duplication or automated external action.

See [source](index.js), [types](index.d.ts), [guide](README.md).
