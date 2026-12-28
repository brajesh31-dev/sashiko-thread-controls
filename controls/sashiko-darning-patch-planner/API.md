# Darning Patch Planner API

Fixed fictional defect cells [0,1,5,6,9,10,14] in 4×4. Canonical anchors max3 unique row/col0..2, draft row/col same bound. Each covers exact 2×2 cells, counts may overlap; repairedCount counts only distinct marked defects with coverage>0; overlapCount counts all cells with >1 patch. Reset no anchors/draft0,0.

`value: {anchors:{row:number;col:number}[];draft:{row:number;col:number}}`

Derived/action: `readonly coverageCounts:number[];readonly repairedCount:number;readonly overlapCount:number;placePatch():boolean;removeLastPatch():boolean;`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native draft selects move preview; Place commits a separate original raster patch, duplicate/limit rejected, Remove last reverses only latest anchor and leaves earlier coverage. Actual count grid remains readable atop raster layers, original patch images do not become painted static cards. No actual cloth repair or advice.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
