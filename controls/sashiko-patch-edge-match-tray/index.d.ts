// Type-only native contract; standalone JS registers the independent element.
export interface SashikoPatchEdgeMatchTrayElement extends HTMLElement { value:{turns:number[];selected:number}; readonly edgeSignatures:number[][];readonly seams:{first:number;firstSide:number;second:number;secondSide:number;match:boolean}[];readonly matchCount:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-patch-edge-match-tray":SashikoPatchEdgeMatchTrayElement; }}
