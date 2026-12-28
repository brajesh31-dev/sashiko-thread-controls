# Spool Winder API

Turns integer0–48; fullLayers=floor(turns/12), remainder=turns%12. Reset0. Visual four layer bars reflect actual per-layer fraction. No auto timers or simulated progress.

## Value and derived state

`value: {turns:number}`

Derived: `readonly fullLayers:number;readonly remainder:number;`

Programmatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.

## Edges

Native range and Wind/Unwind buttons commit real reversible state, independent original spool rotates 30° per turn and layer bars fill; limits disable boundary actions. No motor, real equipment or physical instruction.

See [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/sashiko-spool-winder/index.html), [testing](../../docs/TESTING.md).
