# Spool Inversion Witness API

Six labeled values0–5, permutation of label IDs0–5, selected position0–5 and witness ordinal clamped to current pair list. Strict inversion iff earlier value greater than later. Pairs index order; equal excluded; selectedPair null if none. Reset values[4,1,3,1,5,0], identity order, selected0,witness0.

`value: {values:number[];order:number[];selected:number;witness:number}`

Derived/action: `readonly inversions:number[][];readonly inversionCount:number;readonly selectedPair:number[]|null;exchangeAdjacent():boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native spool selection, value slider, previous/next pair; Exchange adjacent pair enabled only for adjacent descending pair and swaps labeled identities, reducing count exactly one. Actual marker spans witness positions, lifted spools, no machinery or real textile sorting.

See [source](index.js), [types](index.d.ts), [guide](README.md).
