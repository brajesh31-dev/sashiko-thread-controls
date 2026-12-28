# Fiber Allocation Exchange API

Four integer bins0–12 with sum12, source/destination distinct zero-based, amount1–12. Transfer succeeds only if source has amount; otherwise returns false, updates rejection readout but leaves canonical state unchanged. One successful transfer snapshot contains exact bins and source/destination/amount plus visual token identities; undo restores exact pre-transfer state; valid programmatic assignment clears history. Source/destination selecting the other swaps identities; reset bins6,2,4,0 source0 destination3 amount2.

`value: {bins:number[];source:number;destination:number;amount:number}`

Derived/action: `readonly total:number;readonly canTransfer:boolean;readonly canUndo:boolean;readonly lastResult:string;transferSelected():boolean;undoTransfer():boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native bin buttons choose source, native selects choose source/destination, range request and transfer/undo. Actual twelve independent original skeins move between bins; conservation, insufficient rejection and rollback visible. No real transfer, purchases, accounts, storage or booking.

See [source](index.js), [types](index.d.ts), [guide](README.md).
