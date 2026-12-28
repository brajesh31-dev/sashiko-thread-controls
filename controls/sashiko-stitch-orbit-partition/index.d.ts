// Type-only native contract; standalone JS registers the independent element.
export interface SashikoStitchOrbitPartitionElement extends HTMLElement { value:{cells:boolean[];turn:1|2;selected:number;mode:"inspect"|"tone"}; readonly orbits:{label:number;cells:number[];uniform:boolean}[];readonly selectedOrbit:{label:number;cells:number[];uniform:boolean};readonly uniformCount:number;toggleTone(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-stitch-orbit-partition":SashikoStitchOrbitPartitionElement; }}
