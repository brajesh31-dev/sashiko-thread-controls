// Type-only native contract; standalone JS registers the independent element.
export interface SashikoLoomPairMatchingElement extends HTMLElement { value:{cells:boolean[]}; readonly assignment:(number|null)[];readonly pairs:{row:number;col:number}[];readonly matchingSize:number;toggleEdge(row:number,col:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-loom-pair-matching":SashikoLoomPairMatchingElement; }}
