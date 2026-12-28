# Patch Edge Match Tray API

Four fixed independent tiles, each clockwise quarter-turn0–3, selected index0–3. Edge signatures north/east/south/west rotate with tile. Exactly four internal adjacency comparisons; edge equality yields matchCount. Reset all orientations0 and selected0 (all four seams match).

`value: {turns:number[];selected:number}`

Derived/action: `readonly edgeSignatures:number[][];readonly seams:{first:number;firstSide:number;second:number;secondSide:number;match:boolean}[];readonly matchCount:number;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native tile buttons/select choose, clock/counterclockwise buttons rotate original raster and corner code marker; exact visible edge symbols and matched seam flags update. No automated solver or real textile compatibility claim.

See [source](index.js), [types](index.d.ts), [guide](README.md).
