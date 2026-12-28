// Type-only contract; native index.js registers the independent element.
export interface SashikoNestedStitchExpansionCardElement extends HTMLElement { value:{first:number;second:number;outer:number}; readonly blockLength:number;readonly expanded:string[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-nested-stitch-expansion-card":SashikoNestedStitchExpansionCardElement; }}
