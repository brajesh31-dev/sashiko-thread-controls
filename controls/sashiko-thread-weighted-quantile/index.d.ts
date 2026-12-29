// Type-only native contract; standalone JS registers the independent element.
export interface SashikoThreadWeightedQuantileElement extends HTMLElement { value:{weights:number[];selected:number;percentile:number}; readonly totalWeight:number;readonly cumulativeWeights:number[];readonly threshold:number|null;readonly quantileIndex:number|null; }
declare global {interface HTMLElementTagNameMap { "sashiko-thread-weighted-quantile":SashikoThreadWeightedQuantileElement; }}
