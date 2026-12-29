// Type-only native contract; standalone JS registers the independent element.
export interface SashikoSpoolInversionWitnessElement extends HTMLElement { value:{values:number[];order:number[];selected:number;witness:number}; readonly inversions:number[][];readonly inversionCount:number;readonly selectedPair:number[]|null;exchangeAdjacent():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-spool-inversion-witness":SashikoSpoolInversionWitnessElement; }}
