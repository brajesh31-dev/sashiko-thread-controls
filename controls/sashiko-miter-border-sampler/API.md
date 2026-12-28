# Miter Border Sampler API

Fictional outer rectangle100×80, inset0–25, corner miter/square. innerArea=(100−2*inset)*(80−2*inset), borderArea=8000−innerArea. Corner selection changes exact drawn path, not area.

`value: {inset:number;corner:"miter"|"square"}`

Derived/action: `readonly innerArea:number;readonly borderArea:number;`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native range shifts four separately oriented original corner clamps and actual SVG border; select alternate diagonal/square seam path. Reset inset10/miter. No real tailoring procedure.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
