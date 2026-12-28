# Palette Graduated Threshold Tray API

Ordered integer lower/upper cut points 0≤low<high≤100. Fixed numeric samples [0,12,24,36,48,60,72,84,100]. Class0 x<low, class1 low≤x<high, class2 x≥high; classes and classCounts exact. Selected sample0–8, reset low24 high72 selected2. UI ranges constrain each other, invalid assignment rejected.

`value: {low:number;high:number;selected:number}`

Derived/action: `readonly samples:number[];readonly classes:number[];readonly classCounts:number[];readonly selectedClass:number;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Two independent native ranges actuate real brass tabs on cloth spectrum; colored zone widths and sample class flags update; the selected sample button exposes exact class. No ranking, continuous color science or real textile/material inference.

See [source](index.js), [types](index.d.ts), [guide](README.md).
