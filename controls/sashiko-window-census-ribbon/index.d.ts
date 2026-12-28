// Type-only native contract; standalone JS registers the independent element.
export interface SashikoWindowCensusRibbonElement extends HTMLElement { value:{cells:boolean[];width:number;start:number}; readonly windowCounts:number[];readonly count:number;readonly proportion:number;readonly maxCount:number;readonly maxStarts:number[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-window-census-ribbon":SashikoWindowCensusRibbonElement; }}
