// Type-only native contract; standalone JS registers the independent element.
export interface SashikoSpoolSuffixReservationsElement extends HTMLElement { value:{capacities:number[];requests:number[];selected:number}; readonly suffixSlack:number[];readonly feasible:boolean;readonly minimumSlack:number;readonly constrainedSuffixes:number[];readonly unmetBySlot:number[];readonly totalUnmet:number; }
declare global {interface HTMLElementTagNameMap { "sashiko-spool-suffix-reservations":SashikoSpoolSuffixReservationsElement; }}
