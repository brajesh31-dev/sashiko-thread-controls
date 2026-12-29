// Type-only native contract; standalone JS registers the independent element.
export interface SashikoMotifMultisetCoverageElement extends HTMLElement { value:{required:number[];offered:number[];side:"required"|"offered";selected:number}; readonly requiredCounts:number[];readonly offeredCounts:number[];readonly overlapCounts:number[];readonly missingCounts:number[];readonly surplusCounts:number[];readonly coverage:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-multiset-coverage":SashikoMotifMultisetCoverageElement; }}
