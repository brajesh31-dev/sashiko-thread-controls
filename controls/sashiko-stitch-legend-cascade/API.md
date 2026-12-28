# Stitch Legend Cascade API

Exactly three levels [collection,panel,cell]; root must be indigo, linen or ochre; panel and cell may be null. The effective tone is the nearest explicit ancestor, selected index0–2, originLevel returns that ancestor index. Reset [indigo,null,ochre], selected2. Invalid roots and bad selectors are rejected.

`value: {tones:["indigo"|"linen"|"ochre","indigo"|"linen"|"ochre"|null,"indigo"|"linen"|"ochre"|null];selected:number}`

Derived/action: `readonly resolvedTones:("indigo"|"linen"|"ochre")[];readonly originLevel:number;readonly effectiveTone:"indigo"|"linen"|"ochre";clearOverride():boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Select a physical linen level, choose a native override; clear local override re-exposes inheritance (disabled for root or already null). The detached brass origin tab follows actual origin level. A local token cascade is not real dye or textile advice.

See [source](index.js), [types](index.d.ts), [guide](README.md).
