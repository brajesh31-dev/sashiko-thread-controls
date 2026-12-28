// Type-only native contract; standalone JS registers the independent element.
export interface SashikoFiberAllocationExchangeElement extends HTMLElement { value:{bins:number[];source:number;destination:number;amount:number}; readonly total:number;readonly canTransfer:boolean;readonly canUndo:boolean;readonly lastResult:string;transferSelected():boolean;undoTransfer():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-fiber-allocation-exchange":SashikoFiberAllocationExchangeElement; }}
