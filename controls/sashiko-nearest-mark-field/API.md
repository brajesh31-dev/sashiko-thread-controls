# Nearest Mark Field API

Boolean array16, selected0–15, mode inspect or mark. Minimum Manhattan distance between selected and every marked cell is nullable for empty, nearestCells lists every exact tied mark in ascending order. Toggle selects edited mark, reset marks0,2,12 selected1 inspect.

`value: {cells:boolean[];selected:number;mode:"inspect"|"mark"}`

Derived/action: `readonly minimumDistance:number|null;readonly nearestCells:number[];toggleMark(i:number):boolean;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native cell buttons inspect or toggle based on chosen mode, range selects cell, Toggle selected and Clear marks. Detached brass ring follows actual selected cell and ties remain visible. No real location, route, navigation, targeting, diagnosis or repair.

See [source](index.js), [types](index.d.ts), [guide](README.md).
