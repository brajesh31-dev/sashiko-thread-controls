// Type-only native contract; standalone JS registers the independent element.
export interface SashikoDefectRegionInspectorElement extends HTMLElement { value:{cells:boolean[];selected:number|null}; readonly regions:{label:number;cells:number[];size:number}[];readonly largestSize:number;readonly largestTies:number[];readonly selectedRegion:{label:number;cells:number[];size:number}|null;toggleCell(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-defect-region-inspector":SashikoDefectRegionInspectorElement; }}
