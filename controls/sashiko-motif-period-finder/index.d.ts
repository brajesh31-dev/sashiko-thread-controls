// Type-only native contract; standalone JS registers the independent element.
export interface SashikoMotifPeriodFinderElement extends HTMLElement { value:{cells:boolean[]}; readonly period:number;readonly repeats:number;readonly groups:boolean[][];toggleCell(i:number):boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-motif-period-finder":SashikoMotifPeriodFinderElement; }}
