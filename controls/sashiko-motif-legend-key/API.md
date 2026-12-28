# Motif Legend Key API

Fixed 12 abstract symbol cells, each A/B/C. Mapping each independent enum dash/cross/dot permits same glyph for multiple symbols. selected A/B/C records last chosen map. glyphChart returns actual mapped cells, glyphCounts recomputes all three counts; original symbols never changed. Reset A dash/B cross/C dot, selected A.

`value: {mapping:{A:"dash"|"cross"|"dot";B:"dash"|"cross"|"dot";C:"dash"|"cross"|"dot"};selected:"A"|"B"|"C"}`

Derived/action: `readonly glyphChart:string[];readonly glyphCounts:{dash:number;cross:number;dot:number};`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Three native selects choose mapping and cause actual displayed glyphs and accessible labels to update. Original index marker follows edited symbol, and matching source-symbol cells highlighted even when glyphs match other symbols. No traditional or historical pattern claim.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
