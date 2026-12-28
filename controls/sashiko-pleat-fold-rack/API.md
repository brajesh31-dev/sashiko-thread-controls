# Pleat Fold Rack API

Count integer1–6 and depth1–4. Fixed illustrative 60 toy units, takeUp=2*count*depth, remaining=60-takeUp; positive range12..58. Reset count3/depth2.

## Value and derived state

`value: {count:number;depth:number}`

Derived: `readonly remaining:number;readonly takeUp:number;`

Programmatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.

## Edges

Native ranges modify real count and depth, exactly count separate fold layers visible. Actual pale folded strip width scales to remaining/60; moving edge marks remaining width. No real fabric measurements.

See [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/sashiko-pleat-fold-rack/index.html), [testing](../../docs/TESTING.md).
