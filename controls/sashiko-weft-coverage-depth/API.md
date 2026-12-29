# Weft Coverage Depth API

Six independent half-open integer endpoints 0≤start≤end≤8; selected band0–5; inspected integer unit0–7. Depth number of bands covering each unit, histogram index0–6 exact number of units, maximumDepth and all maximumUnits. Reset [[0,3],[1,5],[4,7],[2,4],[6,8],[0,0]], selected0,unit2.

`value: {bands:number[][];selected:number;unit:number}`

Derived/action: `readonly depth:number[];readonly depthHistogram:number[];readonly maximumDepth:number;readonly maximumUnits:number[];readonly inspectedDepth:number;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Band buttons select, native sliders edit endpoints with opposite end clamped on crossing, native unit slider shifts separate pointer. Original cloth strips extend to true normalized interval positions and empty bands hidden, no interval merge or practical measurement.

See [source](index.js), [types](index.d.ts), [guide](README.md).
