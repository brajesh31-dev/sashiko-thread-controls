# Spool Deficit Waterfall API

Initial integer0–36; six increments integers−6..6; selected0–5. Prefix sums and levels include initial, minimumInitial=max(0,−min(0,prefix)), shortfall=max(0,minimumInitial−initial), firstDeficit earliest negative level or null. recoveredLevels uses max(initial,minimumInitial) without changing increments. Reset initial2 increments[-3,2,-4,6,-2,3], selected2.

`value: {initial:number;increments:number[];selected:number}`

Derived/action: `readonly prefixIncrements:number[];readonly levels:number[];readonly minimumInitial:number;readonly shortfall:number;readonly firstDeficit:number|null;readonly recoveredLevels:number[];`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native selected spool slot and independent initial/increment sliders. Each actual spool moves vertically with signed running level; brass marker selected slot; Use required reserve sets initial to max(current,required) with no changes to increments. Not real cash, safety reserve, engineering or production.

See [source](index.js), [types](index.d.ts), [guide](README.md).
