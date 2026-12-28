# Running Stitch Seam API

Length and gap bounded integers3–15 and2–12. The literal SVG line runs from0 to100 and CSS stroke-dasharray uses length/gap; coverage is floor(100/(length+gap))*length plus the clipped final stitch, ignoring cosmetic round cap extension. Reset length8/gap5.

## Value and derived state

`value: {length:number;gap:number}`

Derived: `readonly coverage:number;`

Programmatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.

## Edges

Two native range inputs support keyboard/touch and emit input/change. Actual SVG dash geometry changes; independent original needle position marks first stitch endpoint, not a decorative static icon. No real sewing procedure.

See [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/sashiko-running-stitch-seam/index.html), [testing](../../docs/TESTING.md).
