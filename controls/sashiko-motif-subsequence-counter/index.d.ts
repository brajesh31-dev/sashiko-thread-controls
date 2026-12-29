// Type-only native contract; standalone JS registers the independent element.
export interface SashikoMotifSubsequenceCounterElement extends HTMLElement { value:{source:number[];pattern:number[];side:"source"|"pattern";selected:number;witness:number}; readonly dpRows:number[][];readonly subsequenceCount:number;readonly witnesses:number[][];readonly selectedWitness:number[]|null; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-subsequence-counter":SashikoMotifSubsequenceCounterElement; }}
