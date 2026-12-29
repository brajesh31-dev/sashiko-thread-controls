# Thread Weighted Quantile API

Six ordered category weights0–6, selected0–5, percentile0–100. Total/cumulative sums, nearest-rank threshold max(1,ceil(total*p/100)) for total>0, quantile first index cumulative≥threshold; both null at zero total. Reset [1,2,0,3,1,1], selected2,percentile50.

`value: {weights:number[];selected:number;percentile:number}`

Derived/action: `readonly totalWeight:number;readonly cumulativeWeights:number[];readonly threshold:number|null;readonly quantileIndex:number|null;`. Read actual FormData JSON/currentTarget.value, not fabricated event detail. Native HTMLElement inherited methods remain native. Native reset restores default.

## Interaction and edge cases

Native spool buttons and weight/percentile sliders; zero weight physical piece hidden, selected quantile brass ring moves to actual category. Clear weights null state, native reset. No inference, medical or financial advice.

See [source](index.js), [types](index.d.ts), [guide](README.md).
