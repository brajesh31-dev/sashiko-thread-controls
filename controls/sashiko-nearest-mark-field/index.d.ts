// Type-only native contract; standalone JS registers the independent element.
export interface SashikoNearestMarkFieldElement extends HTMLElement { value:{cells:boolean[];selected:number;mode:"inspect"|"mark"}; readonly minimumDistance:number|null;readonly nearestCells:number[];toggleMark(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-nearest-mark-field":SashikoNearestMarkFieldElement; }}
