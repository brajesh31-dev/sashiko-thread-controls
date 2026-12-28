# Thread Color Splice API

Ordered 1–6 segments, each positive integer length and tone indigo/linen/ochre; lengths sum exactly24. selected valid zero-based; boundaries returns actual cumulative totals including0 and24. Split selected length floor/ceil; mergeNext only adjacent same tone; recolor maintains length and order; one previous edit snapshot for undo (not part of form). Programmatic accepted value clears transient history.

`value: {segments:{length:number;tone:"indigo"|"linen"|"ochre"}[];selected:number}`

Derived/action: `readonly canUndo:boolean;readonly boundaries:number[];splitSelected():boolean;mergeNext():boolean;recolorSelected(tone:"indigo"|"linen"|"ochre"):boolean;undoSplice():boolean;`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native segment buttons or select choose actual segment, color select changes tone, Split/Merge/Undo commit the real sequence. Original independent guide follows midpoint and actual proportional CSS span width uses length/24. Illegal/no-op actions disabled or return false; native form retains canonical ordered segments. Reset 8/8/8 indigo/linen/ochre.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
