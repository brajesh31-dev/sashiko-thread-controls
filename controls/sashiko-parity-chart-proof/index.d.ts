// Type-only native contract; standalone JS registers the independent element.
export interface SashikoParityChartProofElement extends HTMLElement { value:{cells:boolean[]}; readonly rowParity:boolean[];readonly columnParity:boolean[];readonly oddRows:number[];readonly oddColumns:number[];readonly candidate:{row:number;col:number}|null;toggleCell(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-parity-chart-proof":SashikoParityChartProofElement; }}
