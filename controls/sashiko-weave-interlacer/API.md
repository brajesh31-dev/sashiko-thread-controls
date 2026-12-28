# Weave Interlacer API

Pattern plain/twill/basket, phase0..3. Matrix is 4×4 boolean; true vertical ribbon is above, false horizontal. Exact rules plain (r+c+phase)%2=0; twill (r+c+phase)%4<2; basket (floor(r/2)+floor(((c+phase)%4)/2))%2=0. Reset plain/0.

## Value and derived state

`value: {pattern:"plain"|"twill"|"basket";phase:number}`

Derived: `readonly matrix:boolean[][];`

Programmatic setters sanitize or ignore invalid state as defined by the source; no synthetic user event. Native form callback serializes current canonical value. For user event handlers, read `event.currentTarget.value` instead of assuming an event detail. `formResetCallback()` restores the exact default and native form reset does not invent user events.

## Edges

Native pattern select and phase range update actual CSS z-index for each crossing. Each cell announces row, column and top ribbon; distinct native model state. Fictional visual pattern rules, no claim of traditional textile practice.

See [source](index.js), [native type declaration](index.d.ts), [standalone demo](../../demos/sashiko-weave-interlacer/index.html), [testing](../../docs/TESTING.md).
