# Corner Stitch Register API

Horizontal and vertical interval counts integer2–8. Each side emits its start and interior nodes, not its end; total unique nodes2h+2v. Ordered path top left→right, right top→bottom, bottom right→left, left bottom→top; edges assign corners to outgoing side. selected zero-based index clamped to actual count. Reset h4/v3/index0.

`value: {horizontal:number;vertical:number;index:number}`

Derived/action: `readonly perimeterPoints:{x:number;y:number;edge:"top"|"right"|"bottom"|"left"}[];readonly selectedPoint:{x:number;y:number;edge:"top"|"right"|"bottom"|"left"};`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native division and ordinal ranges, Previous/Next actual boundaries. Original detached pointer rotates to each edge with tip at the real selected node; SVG nodes and accessible readout reflect actual unique corners. Normalized local rectangle only, no physical measurement or craft instructions.

See [source](index.js), [types](index.d.ts), [guide](README.md).
