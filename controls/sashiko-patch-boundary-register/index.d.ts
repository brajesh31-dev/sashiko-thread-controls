// Type-only native contract; standalone JS registers the independent element.
export interface SashikoPatchBoundaryRegisterElement extends HTMLElement { value:{cells:boolean[]}; readonly area:number;readonly boundaryEdges:{cell:number;side:"top"|"right"|"bottom"|"left"}[];readonly perimeter:number;toggleCell(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-patch-boundary-register":SashikoPatchBoundaryRegisterElement; }}
