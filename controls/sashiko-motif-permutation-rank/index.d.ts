// Type-only native contract; standalone JS registers the independent element.
export interface SashikoMotifPermutationRankElement extends HTMLElement { value:{order:number[];selected:number}; readonly rank:number;seekRank(n:number):boolean;swapSelected(delta:-1|1):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-permutation-rank":SashikoMotifPermutationRankElement; }}
