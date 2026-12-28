// Type-only native contract; standalone JS registers the independent element.
export interface SashikoBlockMajorityProofElement extends HTMLElement { value:{cells:boolean[];tie:boolean;block:number}; readonly blocks:{indices:number[];count:number;tie:boolean;output:boolean}[];readonly outputGrid:boolean[];readonly tieCount:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-block-majority-proof":SashikoBlockMajorityProofElement; }}
