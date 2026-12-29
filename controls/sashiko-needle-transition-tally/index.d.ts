// Type-only native contract; standalone JS registers the independent element.
export interface SashikoNeedleTransitionTallyElement extends HTMLElement { value:{tokens:number[];selected:number;from:number;to:number}; readonly transitionMatrix:number[][];readonly matchingSteps:number[];readonly selectedCount:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-needle-transition-tally":SashikoNeedleTransitionTallyElement; }}
