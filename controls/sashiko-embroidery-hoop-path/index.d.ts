// Type-only native element contract; runtime index.js registers the tag.
export interface SashikoEmbroideryHoopPathElement extends HTMLElement { value:{path:number[];closed:boolean}; readonly points:number[][];readonly pathLength:number;appendEyelet(i:number):boolean;undo():boolean; }
declare global {interface HTMLElementTagNameMap { "sashiko-embroidery-hoop-path":SashikoEmbroideryHoopPathElement; }}
