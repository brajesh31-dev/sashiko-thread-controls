// Type-only contract; native index.js registers the independent element.
export interface SashikoChartReadingShuttleElement extends HTMLElement { value:{mode:"straight"|"serpentine";index:number}; readonly coordinate:{row:number;col:number;symbol:string};readonly traversal:string[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-chart-reading-shuttle":SashikoChartReadingShuttleElement; }}
