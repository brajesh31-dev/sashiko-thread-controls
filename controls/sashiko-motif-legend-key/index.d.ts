// Type-only contract; native index.js registers the independent element.
export interface SashikoMotifLegendKeyElement extends HTMLElement { value:{mapping:{A:"dash"|"cross"|"dot";B:"dash"|"cross"|"dot";C:"dash"|"cross"|"dot"};selected:"A"|"B"|"C"}; readonly glyphChart:string[];readonly glyphCounts:{dash:number;cross:number;dot:number}; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-legend-key":SashikoMotifLegendKeyElement; }}
