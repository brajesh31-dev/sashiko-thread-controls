# Button Spacing Placket API

Count integer2–6 and end inset0–25 percent. Interval=(100-2*inset)/(count-1), exact position i=inset+i*interval. Reset count4/inset10.

## Value and derived state

`value: {count:number;inset:number}`

Derived: `readonly spacing:number;readonly positions:number[];`

Programmatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.

## Edges

Native ranges change actual count of individually rendered button layers and real positions along original vertical placket. Hidden unused buttons do not leave ghosts. No real garment fit or manufacturing guidance.

See [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/sashiko-button-spacing-placket/index.html), [testing](../../docs/TESTING.md).
