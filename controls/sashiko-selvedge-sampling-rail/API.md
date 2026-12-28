# Selvedge Sampling Rail API

Twelve fixed abstract slots0–11; step integer1–6, offset integer0..step−1, selected sampled ordinal bounded. sampledIndices enumerates offset+n*step within12; selectedIndex obtains actual slot. Reset step3/offset1/selected0.

`value: {step:number;offset:number;selected:number}`

Derived/action: `readonly sampledIndices:number[];readonly selectedIndex:number;`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native step/offset ranges reset selected ordinal; Previous/Next disabled at actual bounds. Selected index pin moves to actual sampled slot; accessible labels distinguish all, sampled and current. No real sampling or statistical inference protocol.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
