# Defect Region Inspector API

Editable Boolean array16, selected region ordinal integer or null, clamped to existing components. Four-neighbor connectivity only, diagonal not connected. Deterministic label=scan order of smallest marked cell, each cells list sorted; largestSize0 for empty and largestTies all labels with exact max. selectedRegion is defensive computed record. Reset fixed three-region pattern.

`value: {cells:boolean[];selected:number|null}`

Derived/action: `readonly regions:{label:number;cells:number[];size:number}[];readonly largestSize:number;readonly largestTies:number[];readonly selectedRegion:{label:number;cells:number[];size:number}|null;toggleCell(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons toggle local mask; native region select inspects a specific region; Clear all and reset. Actual original ring aligns to first selected region cell, largest ties flagged. No actual diagnosis, defect detection from real fabric, repair recommendation or routing.

See [source](index.js), [types](index.d.ts), [guide](README.md).
