// Type-only native contract; standalone JS registers the independent element.
export interface SashikoLoomRunHistogramElement extends HTMLElement { value:{cells:boolean[];selected:number}; readonly runs:{start:number;end:number;length:number;tone:boolean}[];readonly histogram:number[];readonly selectedRun:{start:number;end:number;length:number;tone:boolean}; }
declare global {interface HTMLElementTagNameMap { "sashiko-loom-run-histogram":SashikoLoomRunHistogramElement; }}
