// Type-only native contract; standalone JS registers the independent element.
export interface SashikoPatchHoleCensusElement extends HTMLElement { value:{cells:boolean[];selected:number;mode:"inspect"|"mark"}; readonly outsideCells:number[];readonly holes:{label:number;cells:number[];size:number}[];readonly holeCount:number;readonly holeArea:number;readonly selectedRegion:string;toggleCell(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-patch-hole-census":SashikoPatchHoleCensusElement; }}
