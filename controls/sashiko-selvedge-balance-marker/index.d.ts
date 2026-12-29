// Type-only native contract; standalone JS registers the independent element.
export interface SashikoSelvedgeBalanceMarkerElement extends HTMLElement { value:{values:number[];selected:number;cut:number}; readonly prefixTotals:number[];readonly suffixTotals:number[];readonly equalCuts:number[];readonly leftTotal:number;readonly rightTotal:number;readonly difference:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-selvedge-balance-marker":SashikoSelvedgeBalanceMarkerElement; }}
