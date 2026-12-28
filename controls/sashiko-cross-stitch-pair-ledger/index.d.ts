// Type-only native contract; standalone JS registers the independent element.
export interface SashikoCrossStitchPairLedgerElement extends HTMLElement { value:{cells:number[];diagonal:0|1;selected:number}; readonly emptyCount:number;readonly singleCount:number;readonly crossCount:number;toggleDiagonal(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-cross-stitch-pair-ledger":SashikoCrossStitchPairLedgerElement; }}
