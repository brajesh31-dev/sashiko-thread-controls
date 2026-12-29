# Palette Cumulative Remap API

Six counts integers0–6, selected0–5. Cumulative counts are nondecreasing sums; totalPopulation sum. mappedLevels floor(5*cumulative/total) for every bin, null for total0; selectedLevel corresponding value. Reset [1,2,0,3,1,2], selected3.

`value: {counts:number[];selected:number}`

Derived/action: `readonly totalPopulation:number;readonly cumulativeCounts:number[];readonly mappedLevels:(number|null)[];readonly selectedLevel:number|null;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native slot chooses active count, slider modifies population; actual original linen swatch scales horizontally with count and changes graphic tone based on mapped level, independent brass marker tracks selected bin. Not image processing, calibrated colors, actual pigment or material science.

See [source](index.js), [types](index.d.ts), [guide](README.md).
