# Patch Boundary Register API

Exactly 16 Boolean cells, zero-based row-major. Area counts marks; boundaryEdges lists marked-cell exposed top/right/bottom/left sides in deterministic cell/side order; a shared side with another marked cell is excluded, including inner hole boundaries. Perimeter is count of unit exposed sides. Reset marks0,1,4.

`value: {cells:boolean[]}`

Derived/action: `readonly area:number;readonly boundaryEdges:{cell:number;side:"top"|"right"|"bottom"|"left"}[];readonly perimeter:number;toggleCell(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons toggle original individual cloth patches and actual SVG segments trace the exposed unit edges; Mark all/Clear chart and native reset. Exact local shape only, no real measurement or fabrication.

See [source](index.js), [types](index.d.ts), [guide](README.md).
