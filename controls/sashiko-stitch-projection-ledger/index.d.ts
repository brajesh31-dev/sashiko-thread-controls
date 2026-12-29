// Type-only native contract; standalone JS registers the independent element.
export interface SashikoStitchProjectionLedgerElement extends HTMLElement { value:{cells:boolean[];rowTargets:number[];columnTargets:number[];row:number;column:number}; readonly rowCounts:number[];readonly columnCounts:number[];readonly rowDeltas:number[];readonly columnDeltas:number[];readonly crossingMarked:boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-stitch-projection-ledger":SashikoStitchProjectionLedgerElement; }}
