# Notch Register Strips API

Fixed marks first [10,35,60,85], second [15,35,65,90]. Offset integer−15..15, tolerance0–5; a match when |first−(second+offset)|≤tolerance. Actual distinct matched pairs include first/second index and signed delta. Wide mark spacing and low tolerance prevent duplicate exact candidate matches.

`value: {offset:number;tolerance:number}`

Derived/action: `readonly matchingNotches:{first:number;second:number;delta:number}[];`. Read canonical FormData JSON and native event currentTarget; no fabricated detail. Inherited HTMLElement native methods remain native, not replaced by domain actions. Valid assignment is silent, native reset restores defaults.

## Interaction and edge cases

Native ranges update actual horizontal lower strip translation and highlighted native code notches, independent original raster strip on empty recess. Reset offset0/tolerance2. Local toy spacing only.

See [source](index.js), [types](index.d.ts), [consumer guide](README.md).
