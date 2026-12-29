# Motif Subsequence Counter API

Eight source tokens0–2, three pattern tokens0–2, side source/pattern, selected index within side, witness ordinal bounded to actual count. DP row0 [1,0,0,0]; extend by previous row when token matches next pattern position. Witnesses increasing triples lexicographic, count exact even repeated symbols, null absent. Reset source[0,1,0,2,1,0,2,1],pattern[0,1,2],source0,witness0.

`value: {source:number[];pattern:number[];side:"source"|"pattern";selected:number;witness:number}`

Derived/action: `readonly dpRows:number[][];readonly subsequenceCount:number;readonly witnesses:number[][];readonly selectedWitness:number[]|null;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native source/pattern buttons choose index, select changes actual token, previous/next chooses indexed witness. Original source tiles rise for matching index tuple, distinct from unordered multiset. No real text ingestion.

See [source](index.js), [types](index.d.ts), [guide](README.md).
