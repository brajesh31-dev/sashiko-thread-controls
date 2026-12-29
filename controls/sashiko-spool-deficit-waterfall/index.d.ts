// Type-only native contract; standalone JS registers the independent element.
export interface SashikoSpoolDeficitWaterfallElement extends HTMLElement { value:{initial:number;increments:number[];selected:number}; readonly prefixIncrements:number[];readonly levels:number[];readonly minimumInitial:number;readonly shortfall:number;readonly firstDeficit:number|null;readonly recoveredLevels:number[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-spool-deficit-waterfall":SashikoSpoolDeficitWaterfallElement; }}
