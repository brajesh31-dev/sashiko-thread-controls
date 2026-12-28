# Embroidery Hoop Path API

Path array distinct zero-based eyelet IDs0–7, closed boolean. Closure requires at least3. points is copied real fixed normalized coordinates and explicit first point when closed. pathLength is successive Euclidean toy lengths. appendEyelet(i) rejects duplicate, invalid, disabled and closed; undo opens closed path first, else removes final point. Reset [0,2,4], open.

## Value and derived state

`value: {path:number[];closed:boolean}`

Derived: `readonly points:number[][];readonly pathLength:number;appendEyelet(i:number):boolean;undo():boolean;`

Programmatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.

## Edges

Direct native eyelet buttons and separate labeled selector/Append support touch and keyboard, close checkbox, Undo. Real SVG polyline runs through exact eyelet positions. All state local, no navigation/routing service.

See [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/sashiko-embroidery-hoop-path/index.html), [testing](../../docs/TESTING.md).

Native DOM method boundary: `append(...nodes)` remains the inherited HTMLElement method, for adding light-DOM Nodes or strings. `appendEyelet(i)` is the distinct numbered-eyelet action; native child insertion never mutates the path value. The native browser and strict TypeScript fixtures check this interface.
