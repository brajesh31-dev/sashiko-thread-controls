# Thread Ply Twist API

Integer turns0–4, phase normalized0–359, direction left/right. Two graphic strands are sinusoids symmetric around y20; phase and signed rate determine actual internal crossing positions where angle=kπ, endpoints excluded. Zero turns has no discrete crossings.

`value: {turns:number;phase:number;direction:"left"|"right"}`

Derived/action: `readonly crossingPositions:number[];`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native ranges and direction select repaint literal SVG paths and markers; separate original knob rotates according to phase. No motor, real twisting, pressure or physics claim. Reset2 turns/phase0/right.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
