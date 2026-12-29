// Type-only native contract; standalone JS registers the independent element.
export interface SashikoWeftCoverageDepthElement extends HTMLElement { value:{bands:number[][];selected:number;unit:number}; readonly depth:number[];readonly depthHistogram:number[];readonly maximumDepth:number;readonly maximumUnits:number[];readonly inspectedDepth:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-weft-coverage-depth":SashikoWeftCoverageDepthElement; }}
