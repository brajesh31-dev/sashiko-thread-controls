// Type-only contract; native index.js registers the independent element.
export interface SashikoThreadPlyTwistElement extends HTMLElement { value:{turns:number;phase:number;direction:"left"|"right"}; readonly crossingPositions:number[]; }
declare global {interface HTMLElementTagNameMap { "sashiko-thread-ply-twist":SashikoThreadPlyTwistElement; }}
