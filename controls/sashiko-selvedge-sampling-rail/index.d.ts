// Type-only contract; native index.js registers the independent element.
export interface SashikoSelvedgeSamplingRailElement extends HTMLElement { value:{step:number;offset:number;selected:number}; readonly sampledIndices:number[];readonly selectedIndex:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-selvedge-sampling-rail":SashikoSelvedgeSamplingRailElement; }}
