# Chart Reading Shuttle API

Fixed sixteen abstract A/B/C cells in four rows. Mode straight rows or serpentine (odd zero-based rows reverse); ordinal integer0–15, coordinate exact zero-based row/col plus actual symbol, traversal complete ordered sequence. Reset serpentine/index5.

`value: {mode:"straight"|"serpentine";index:number}`

Derived/action: `readonly coordinate:{row:number;col:number;symbol:string};readonly traversal:string[];`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native mode select, ordinal range, Previous/Next bounds, actual native chart buttons choose that cell’s exact inverse ordinal. Original shuttle pointer moves to the selected real chart cell; selected pressed state and accessible labels announce position. No actual textile notation or instructions.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
