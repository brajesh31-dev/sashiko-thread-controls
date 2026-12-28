# Parity Chart Proof API

Editable Boolean array16. Row and column odd parity flags independently count mark parity, oddRows and oddColumns zero-based; candidate object only when exactly one odd row and one odd column. Candidate is a flagged intersection, never proof of error, diagnosis or correction. Multiple changes can cancel. Reset fixed chart with even parity.

`value: {cells:boolean[]}`

Derived/action: `readonly rowParity:boolean[];readonly columnParity:boolean[];readonly oddRows:number[];readonly oddColumns:number[];readonly candidate:{row:number;col:number}|null;toggleCell(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons toggle chart, Clear chart and One mark example set harmless toy states. Actual row/column flags show O/E and original cursor appears only for candidate, no security/system significance. No repair recommendation.

See [source](index.js), [types](index.d.ts), [guide](README.md).
