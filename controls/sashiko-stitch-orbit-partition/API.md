# Stitch Orbit Partition API

16 Boolean tone cells; selected0–15; rotation turn1 (90° clockwise) or2 (180°), mode inspect/tone. Apply rotation until return to starting cell, label disjoint groups by smallest cell scan order, sorted members; uniform iff all same tone. Reset marked0,3,12,15,5; turn1 selected0 inspect.

`value: {cells:boolean[];turn:1|2;selected:number;mode:"inspect"|"tone"}`

Derived/action: `readonly orbits:{label:number;cells:number[];uniform:boolean}[];readonly selectedOrbit:{label:number;cells:number[];uniform:boolean};readonly uniformCount:number;toggleTone(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cells inspect or toggle according to mode; native transform select changes actual orbit partition, detached frame follows selected cell and all orbit members visibly outlined. Read exact orbit membership and uniform flags; no mirror repair, real defect correction or identity claim.

See [source](index.js), [types](index.d.ts), [guide](README.md).
